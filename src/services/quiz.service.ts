import { randomUUID } from 'crypto';
import Joi from 'joi';
import { store } from '../store/memory.store';
import {
	Option,
	Question,
	QuestionType,
	Quiz,
	ScoreResult,
	SubmitAnswerItem,
	UUID,
} from '../models/types';
import { connectMongo, mongoEnabled } from '../db/mongo';
import * as Repo from '../repositories/quiz.repo';

if (mongoEnabled()) {
	// fire and forget connect
	connectMongo().catch((e) => console.error('Mongo connect error', e));
}

const createQuizSchema = Joi.object({
	title: Joi.string().min(1).max(200).required(),
});

const optionInputSchema = Joi.object({
	text: Joi.string().min(1).max(300).required(),
	isCorrect: Joi.boolean().optional(),
});

const addQuestionSchema = Joi.object({
	text: Joi.string().min(1).max(1000).required(),
	type: Joi.string()
		.valid(QuestionType.SingleChoice, QuestionType.MultipleChoice, QuestionType.Text)
		.required(),
	options: Joi.when('type', {
		is: Joi.valid(QuestionType.SingleChoice, QuestionType.MultipleChoice),
		then: Joi.array().items(optionInputSchema).min(2).max(10).required(),
		otherwise: Joi.forbidden(),
	}),
	// still allow explicit ids optionally
	correctOptionId: Joi.string().guid({ version: 'uuidv4' }).optional(),
	correctOptionIds: Joi.array().items(Joi.string().guid({ version: 'uuidv4' })).optional(),
	maxWords: Joi.when('type', {
		is: QuestionType.Text,
		then: Joi.number().integer().min(1).max(300).default(300),
		otherwise: Joi.forbidden(),
	}),
});

export async function createQuiz(title: string): Promise<Quiz> {
	const { error } = createQuizSchema.validate({ title });
	if (error) {
		throw new Error(error.message);
	}
	if (mongoEnabled()) return Repo.createQuiz(title);
	const quiz: Quiz = { id: randomUUID(), title, questions: [] };
	store.saveQuiz(quiz);
	return quiz;
}

export async function listQuizzes(): Promise<Quiz[]> {
	if (mongoEnabled()) return Repo.listQuizzes();
	return store.getAllQuizzes();
}

export async function addQuestion(
	quizId: UUID,
	payload: {
		text: string;
		type: QuestionType;
		options?: { text: string; isCorrect?: boolean }[];
		correctOptionId?: UUID;
		correctOptionIds?: UUID[];
		maxWords?: number;
	}
): Promise<Question> {
	const { error } = addQuestionSchema.validate(payload);
	if (error) {
		throw new Error(error.message);
	}

	if (payload.type === QuestionType.Text) {
		const question: Question = {
			id: randomUUID(),
			text: payload.text,
			type: QuestionType.Text,
			maxWords: payload.maxWords ?? 300,
		};
		if (mongoEnabled()) return Repo.addQuestion(quizId, question);
		const quiz = store.getQuiz(quizId);
		if (!quiz) throw new Error('Quiz not found');
		quiz.questions.push(question);
		store.saveQuiz(quiz);
		return question;
	}

	const options: Option[] = (payload.options || []).map((o) => ({ id: randomUUID(), text: o.text }));

	if (payload.type === QuestionType.SingleChoice) {
		let correctId: UUID | undefined = payload.correctOptionId;
		if (!correctId) {
			const idx = (payload.options || []).findIndex((o) => o.isCorrect);
			if (idx >= 0) correctId = options[idx]?.id;
		}
		if (!correctId) throw new Error('Single choice must have exactly one correct option');
		if (!options.find((o) => o.id === correctId)) {
			throw new Error('correct option must match one of the created options');
		}
		const numFlags = (payload.options || []).filter((o) => o.isCorrect).length;
		if ((payload.correctOptionId && numFlags > 0) || numFlags > 1) {
			throw new Error('Provide exactly one correct option');
		}
		const question: Question = {
			id: randomUUID(),
			text: payload.text,
			type: QuestionType.SingleChoice,
			options,
			correctOptionId: correctId,
		};
		if (mongoEnabled()) return Repo.addQuestion(quizId, question);
		const quiz = store.getQuiz(quizId);
		if (!quiz) throw new Error('Quiz not found');
		quiz.questions.push(question);
		store.saveQuiz(quiz);
		return question;
	}

	// multiple choice
	let correctIds: UUID[] | undefined = payload.correctOptionIds;
	if (!correctIds || correctIds.length === 0) {
		correctIds = (payload.options || [])
			.map((o, i) => (o.isCorrect ? options[i]?.id : undefined))
			.filter((x): x is UUID => Boolean(x));
	}
	if (!correctIds || correctIds.length === 0) throw new Error('Multiple choice must have at least one correct option');
	const optionIds = new Set(options.map((o) => o.id));
	const allValid = correctIds.every((id) => optionIds.has(id));
	if (!allValid) {
		throw new Error('All correctOptionIds must match created options');
	}
	const question: Question = {
		id: randomUUID(),
		text: payload.text,
		type: QuestionType.MultipleChoice,
		options,
		correctOptionIds: correctIds,
	};
	if (mongoEnabled()) return Repo.addQuestion(quizId, question);
	const quiz = store.getQuiz(quizId);
	if (!quiz) throw new Error('Quiz not found');
	quiz.questions.push(question);
	store.saveQuiz(quiz);
	return question;
}

export async function getPublicQuestions(quizId: UUID): Promise<Array<
	Omit<Question, 'correctOptionId' | 'correctOptionIds' | 'answer'>
>> {
	const quiz = mongoEnabled() ? await Repo.getQuiz(quizId) : store.getQuiz(quizId);
	if (!quiz) throw new Error('Quiz not found');
	return quiz.questions.map((q) => {
		const { id, text, type } = q;
		if (q.type === QuestionType.SingleChoice || q.type === QuestionType.MultipleChoice) {
			return { id, text, type, options: q.options } as any;
		}
		return { id, text, type, maxWords: q.maxWords } as any;
	});
}

export async function scoreSubmission(quizId: UUID, answers: SubmitAnswerItem[]): Promise<ScoreResult> {
	const quiz = mongoEnabled() ? await Repo.getQuiz(quizId) : store.getQuiz(quizId);
	if (!quiz) throw new Error('Quiz not found');

	let score = 0;
	let total = quiz.questions.length;

	for (const q of quiz.questions) {
		const ans = answers.find((a) => a.questionId === q.id);
		if (!ans) continue;
		if (q.type === QuestionType.SingleChoice) {
			if (ans.selectedOptionIds && ans.selectedOptionIds.length === 1) {
				if (ans.selectedOptionIds[0] === q.correctOptionId) score += 1;
			}
			continue;
		}
		if (q.type === QuestionType.MultipleChoice) {
			const selected = new Set(ans.selectedOptionIds || []);
			const correct = new Set(q.correctOptionIds);
			const allCorrectSelected = Array.from(correct).every((id) => selected.has(id));
			const noIncorrectSelected = Array.from(selected).every((id) => correct.has(id));
			if (allCorrectSelected && noIncorrectSelected) score += 1; // full match only
			continue;
		}
		if (q.type === QuestionType.Text) {
			const text = ans.textAnswer?.trim() || '';
			if (!text) continue;
			const words = text.split(/\s+/).filter(Boolean);
			if (q.maxWords && words.length <= q.maxWords) {
				score += 1;
			}
		}
	}

	return { score, total };
}

export async function getQuizById(quizId: UUID): Promise<Quiz | undefined> {
	return mongoEnabled() ? Repo.getQuiz(quizId) : store.getQuiz(quizId);
}
