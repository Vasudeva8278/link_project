import { Router } from 'express';
import * as QuizController from '../controllers/quiz.controller';

export const quizRouter = Router();

// Create quiz
quizRouter.post('/', QuizController.createQuiz);

// List quizzes (bonus)
quizRouter.get('/', QuizController.listQuizzes);

// Add question to a quiz
quizRouter.post('/:quizId/questions', QuizController.addQuestion);

// Get questions for a quiz (without correct answers)
quizRouter.get('/:quizId/questions', QuizController.getQuizQuestions);

// Submit answers and get score
quizRouter.post('/:quizId/submit', QuizController.submitAnswers);
