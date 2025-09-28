import { createQuiz, addQuestion, scoreSubmission, getQuizById } from '../src/services/quiz.service';
import { QuestionType } from '../src/models/types';
import { store } from '../src/store/memory.store';

describe('Scoring logic', () => {
	beforeEach(() => {
		store.reset();
	});

	test('scores single choice correctly', () => {
		const quiz = createQuiz('Single');
		const q = addQuestion(quiz.id, {
			text: '2+2?',
			type: QuestionType.SingleChoice,
			options: [{ text: '3' }, { text: '4', isCorrect: true }],
		});
		const created = (getQuizById(quiz.id)!).questions[0] as any;
		const wrong = created.options[0].id;
		const right = created.options[1].id;
		let res = scoreSubmission(quiz.id, [{ questionId: created.id, selectedOptionIds: [wrong] }]);
		expect(res.score).toBe(0);
		res = scoreSubmission(quiz.id, [{ questionId: created.id, selectedOptionIds: [right] }]);
		expect(res.score).toBe(1);
		expect(res.total).toBe(1);
	});

	test('scores multiple choice requires exact match', () => {
		const quiz = createQuiz('Multi');
		addQuestion(quiz.id, {
			text: 'Select vowels',
			type: QuestionType.MultipleChoice,
			options: [{ text: 'a', isCorrect: true }, { text: 'b' }, { text: 'e', isCorrect: true }],
		});
		const created = (getQuizById(quiz.id)!).questions[0] as any;
		const a = created.options[0].id;
		const b = created.options[1].id;
		const e = created.options[2].id;
		let res = scoreSubmission(quiz.id, [{ questionId: created.id, selectedOptionIds: [a] }]);
		expect(res.score).toBe(0);
		res = scoreSubmission(quiz.id, [{ questionId: created.id, selectedOptionIds: [a, b] }]);
		expect(res.score).toBe(0);
		res = scoreSubmission(quiz.id, [{ questionId: created.id, selectedOptionIds: [a, e] }]);
		expect(res.score).toBe(1);
		expect(res.total).toBe(1);
	});

	test('scores text within max words as correct', () => {
		const quiz = createQuiz('Text');
		addQuestion(quiz.id, {
			text: 'Explain AI',
			type: QuestionType.Text,
			maxWords: 10,
		});
		const q = (getQuizById(quiz.id)!).questions[0];
		const result = scoreSubmission(quiz.id, [
			{ questionId: q.id, textAnswer: 'AI builds intelligent systems' },
		]);
		expect(result.score).toBe(1);
		expect(result.total).toBe(1);
	});
});
