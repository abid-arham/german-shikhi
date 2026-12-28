import type { ICard } from "../module/lesson/lesson.interface";
import type { IMockSitting } from "../module/mock/mock.interface";

/** Everything the course remembers about a learner. It stays on this device. */
export interface IState {
	/** The review state of each studied word, by its German text. */
	cards: Record<string, ICard>;
	stars: number;
	streak: number;
	lastDay?: string;
	/** Finished tasks and passed tests, as "0:listen" and "0:test". */
	done: Record<string, boolean>;
	/** Best score of each game. */
	best?: Record<string, number>;
	examDay?: string;
	ticket?: string;
	/** Whether stories show every line's Bangla meaning. */
	storyBn?: boolean;
	mock?: IMockSitting;
	mockBest?: number;
	mockTaken?: number;
}
