import { QuestionType } from './models/types';
import * as QuizService from './services/quiz.service';

export async function seedIfEmpty(): Promise<void> {
    const quizzes = await QuizService.listQuizzes();
    if (quizzes.length > 0) return;

    const quiz = await QuizService.createQuiz('General Knowledge');

    await QuizService.addQuestion(quiz.id, {
        text: 'HTTP stands for?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'HyperText Transfer Protocol', isCorrect: true },
            { text: 'HighText Transfer Process' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Select vowels',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'a', isCorrect: true },
            { text: 'b' },
            { text: 'e', isCorrect: true },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which statements describe Artificial Intelligence (AI)?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'AI enables machines to mimic human intelligence', isCorrect: true },
            { text: 'AI is only about robotics' },
            { text: 'AI can learn and improve from data', isCorrect: true },
            { text: 'AI is limited to playing games only' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which planet is known as the Red Planet?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'Mars', isCorrect: true },
            { text: 'Venus' },
            { text: 'Jupiter' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which of the following are programming languages?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'Python', isCorrect: true },
            { text: 'HTML' },
            { text: 'Java', isCorrect: true },
            { text: 'CSS' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'What is the capital of India?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'New Delhi', isCorrect: true },
            { text: 'Mumbai' },
            { text: 'Hyderabad' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which one is not a web browser?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'Google Chrome' },
            { text: 'Mozilla Firefox' },
            { text: 'Linux', isCorrect: true },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which countries are part of the G7?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'USA', isCorrect: true },
            { text: 'Canada', isCorrect: true },
            { text: 'China' },
            { text: 'Japan', isCorrect: true },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: '2 + 2 × 2 = ?',
        type: QuestionType.SingleChoice,
        options: [
            { text: '6', isCorrect: true },
            { text: '8' },
            { text: '4' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which of the following are fruits?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'Apple', isCorrect: true },
            { text: 'Potato' },
            { text: 'Banana', isCorrect: true },
            { text: 'Carrot' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'What is the national currency of Japan?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'Yen', isCorrect: true },
            { text: 'Won' },
            { text: 'Dollar' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which layer of the OSI model is responsible for routing?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'Network Layer', isCorrect: true },
            { text: 'Transport Layer' },
            { text: 'Data Link Layer' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Select the prime numbers.',
        type: QuestionType.MultipleChoice,
        options: [
            { text: '2', isCorrect: true },
            { text: '4' },
            { text: '5', isCorrect: true },
            { text: '9' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'What is the boiling point of water at sea level?',
        type: QuestionType.SingleChoice,
        options: [
            { text: '100°C', isCorrect: true },
            { text: '90°C' },
            { text: '120°C' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which of the following are operating systems?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'Windows', isCorrect: true },
            { text: 'Linux', isCorrect: true },
            { text: 'MySQL' },
            { text: 'MacOS', isCorrect: true },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Who wrote the national anthem of India?',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'Rabindranath Tagore', isCorrect: true },
            { text: 'Bankim Chandra Chatterjee' },
            { text: 'Mahatma Gandhi' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which countries are permanent members of the UN Security Council?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'USA', isCorrect: true },
            { text: 'Russia', isCorrect: true },
            { text: 'Germany' },
            { text: 'China', isCorrect: true },
            { text: 'UK', isCorrect: true },
            { text: 'France', isCorrect: true },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Python is:',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'A high-level programming language', isCorrect: true },
            { text: 'Node.js' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'JavaScript is:',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'A programming language', isCorrect: true },
            { text: 'A dynamic programming paradigm only' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Node.js is:',
        type: QuestionType.SingleChoice,
        options: [
            { text: 'A runtime environment for JavaScript', isCorrect: true },
            { text: 'A programming language' },
        ],
    });

    await QuizService.addQuestion(quiz.id, {
        text: 'Which of the following are databases?',
        type: QuestionType.MultipleChoice,
        options: [
            { text: 'MySQL', isCorrect: true },
            { text: 'MongoDB', isCorrect: true },
            { text: 'ReactJS' },
            { text: 'PostgreSQL', isCorrect: true },
        ],
    });
}
