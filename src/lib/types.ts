export interface Question {
	id: string;
	type: 'multiple-choice' | 'translation';
	question: string;
	options: string[];
	correctAnswer: number;
	explanation?: string;
	difficulty: 'beginner' | 'intermediate' | 'advanced';
	category: string;
}

export interface Lesson {
	id: string;
	title: string;
	description: string;
	difficulty: 'beginner' | 'intermediate' | 'advanced';
	category: string;
	questions: Question[];
	completedAt?: Date;
}

export interface QuizResult {
	lessonId: string;
	score: number;
	totalQuestions: number;
	correctAnswers: number;
	timeSpent: number;
	completedAt: Date;
	answers: {
		questionId: string;
		selectedAnswer: number;
		isCorrect: boolean;
		timeSpent: number;
	}[];
}

export interface UserProgress {
	completedLessons: string[];
	totalScore: number;
	streak: number;
	lastActivityDate: Date;
	quizResults: QuizResult[];
}

export interface Language {
	code: string;
	name: string;
	flag: string;
	lessons: Lesson[];
}