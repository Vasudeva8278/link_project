import { Quiz, UUID } from '../models/types';

class MemoryStore {
	private quizzes: Map<UUID, Quiz> = new Map();

	getAllQuizzes(): Quiz[] {
		return Array.from(this.quizzes.values());
	}

	getQuiz(quizId: UUID): Quiz | undefined {
		return this.quizzes.get(quizId);
	}

	saveQuiz(quiz: Quiz): void {
		this.quizzes.set(quiz.id, quiz);
	}

	reset(): void {
		this.quizzes.clear();
	}
}

export const store = new MemoryStore();
