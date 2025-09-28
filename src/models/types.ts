export type UUID = string; // generated via crypto.randomUUID()

export enum QuestionType {
	SingleChoice = 'single',
	MultipleChoice = 'multiple',
	Text = 'text',
}

export interface Option {
	id: UUID;
	text: string;
}

export interface QuestionBase {
	id: UUID;
	text: string;
	type: QuestionType;
}

export interface SingleChoiceQuestion extends QuestionBase {
	type: QuestionType.SingleChoice;
	options: Option[];
	correctOptionId: UUID;
}

export interface MultipleChoiceQuestion extends QuestionBase {
	type: QuestionType.MultipleChoice;
	options: Option[];
	correctOptionIds: UUID[];
}

export interface TextQuestion extends QuestionBase {
	type: QuestionType.Text;
	maxWords?: number; // validation constraint
	answer?: string; // optional canonical answer for strict mode (not used in basic scoring)
}

export type Question = SingleChoiceQuestion | MultipleChoiceQuestion | TextQuestion;

export interface Quiz {
	id: UUID;
	title: string;
	questions: Question[];
}

export interface SubmitAnswerItem {
	questionId: UUID;
	selectedOptionIds?: UUID[]; // for single/multiple
	textAnswer?: string; // for text
}

export interface ScoreResult {
	score: number;
	total: number;
}
