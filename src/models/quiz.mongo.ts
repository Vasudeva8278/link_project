import mongoose, { Schema, Types } from 'mongoose';
import { QuestionType } from './types';

const OptionSchema = new Schema({
	id: { type: String, required: true },
	text: { type: String, required: true },
}, { _id: false });

const QuestionBase = {
	id: { type: String, required: true },
	text: { type: String, required: true },
	type: { type: String, enum: Object.values(QuestionType), required: true },
};

const SingleQuestionSchema = new Schema({
	...QuestionBase,
	options: { type: [OptionSchema], required: true },
	correctOptionId: { type: String, required: true },
}, { _id: false });

const MultipleQuestionSchema = new Schema({
	...QuestionBase,
	options: { type: [OptionSchema], required: true },
	correctOptionIds: { type: [String], required: true },
}, { _id: false });

const TextQuestionSchema = new Schema({
	...QuestionBase,
	maxWords: { type: Number },
}, { _id: false });

const QuestionSchema = new Schema({
	...QuestionBase,
	options: { type: [OptionSchema] },
	correctOptionId: { type: String },
	correctOptionIds: { type: [String] },
	maxWords: { type: Number },
}, { _id: false, discriminatorKey: 'type' });

const QuizSchema = new Schema({
	id: { type: String, required: true, unique: true },
	title: { type: String, required: true },
	questions: { type: [QuestionSchema], required: true, default: [] },
});

export const QuizModel = mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema);
