import { Request, Response } from 'express';
import * as QuizService from '../services/quiz.service';
import { QuestionType } from '../models/types';

export async function createQuiz(req: Request, res: Response) {
	try {
		const { title } = req.body;
		const quiz = await QuizService.createQuiz(title);
		return res.status(201).json(quiz);
	} catch (err: any) {
		return res.status(400).json({ error: err.message });
	}
}

export async function listQuizzes(_req: Request, res: Response) {
	const quizzes = await QuizService.listQuizzes();
	return res.json(quizzes);
}

export async function addQuestion(req: Request, res: Response) {
	try {
		const { quizId } = req.params;
		const { text, type, options, correctOptionId, correctOptionIds, maxWords } = req.body;
		const question = await QuizService.addQuestion(quizId, {
			text,
			type,
			options,
			correctOptionId,
			correctOptionIds,
			maxWords,
		});
		return res.status(201).json(question);
	} catch (err: any) {
		return res.status(400).json({ error: err.message });
	}
}

export async function getQuizQuestions(req: Request, res: Response) {
	try {
		const { quizId } = req.params;
		const questions = await QuizService.getPublicQuestions(quizId);
		return res.json(questions);
	} catch (err: any) {
		if (err.message === 'Quiz not found') return res.status(404).json({ error: err.message });
		return res.status(400).json({ error: err.message });
	}
}

export async function submitAnswers(req: Request, res: Response) {
	try {
		const { quizId } = req.params;
		const { answers, playerName } = req.body as { answers: any[]; playerName?: string };
		if (!Array.isArray(answers)) return res.status(400).json({ error: 'answers must be an array' });
		const result = await QuizService.scoreSubmission(quizId, answers);
		return res.json({ playerName: playerName || null, ...result });
	} catch (err: any) {
		if (err.message === 'Quiz not found') return res.status(404).json({ error: err.message });
		return res.status(400).json({ error: err.message });
	}
}
