import { randomUUID } from 'crypto';
import { mongoEnabled } from '../db/mongo';
import { QuizModel } from '../models/quiz.mongo';
import { Quiz, Question, UUID } from '../models/types';
import { store } from '../store/memory.store';

export async function saveQuiz(quiz: Quiz): Promise<void> {
	if (mongoEnabled()) {
		await QuizModel.updateOne({ id: quiz.id }, quiz, { upsert: true });
		return;
	}
	store.saveQuiz(quiz);
}

export async function createQuiz(title: string): Promise<Quiz> {
	const quiz: Quiz = { id: randomUUID(), title, questions: [] };
	await saveQuiz(quiz);
	return quiz;
}

export async function listQuizzes(): Promise<Quiz[]> {
	if (mongoEnabled()) {
		const docs = await QuizModel.find().lean();
		return docs as unknown as Quiz[];
	}
	return store.getAllQuizzes();
}

export async function getQuiz(quizId: UUID): Promise<Quiz | undefined> {
	if (mongoEnabled()) {
		const doc = await QuizModel.findOne({ id: quizId }).lean();
		return (doc as unknown as Quiz) || undefined;
	}
	return store.getQuiz(quizId);
}

export async function addQuestion(quizId: UUID, question: Question): Promise<Question> {
	if (mongoEnabled()) {
		const doc = await QuizModel.findOne({ id: quizId });
		if (!doc) throw new Error('Quiz not found');
		doc.questions.push(question as any);
		await doc.save();
		return question;
	}
	const quiz = store.getQuiz(quizId);
	if (!quiz) throw new Error('Quiz not found');
	quiz.questions.push(question);
	store.saveQuiz(quiz);
	return question;
}
