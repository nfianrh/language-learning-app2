import type { UserProgress, QuizResult } from '../types.js';
import { browser } from '$app/environment';

const PROGRESS_KEY = 'language-learning-progress';
const SELECTED_LANGUAGE_KEY = 'selected-language';

const defaultProgress: UserProgress = {
	completedLessons: [],
	totalScore: 0,
	streak: 0,
	lastActivityDate: new Date(),
	quizResults: []
};

export const storageUtils = {
	// Get user progress from localStorage
	getProgress(): UserProgress {
		if (!browser) return defaultProgress;
		
		try {
			const stored = localStorage.getItem(PROGRESS_KEY);
			if (!stored) return defaultProgress;
			
			const parsed = JSON.parse(stored);
			// Convert date strings back to Date objects
			parsed.lastActivityDate = new Date(parsed.lastActivityDate);
			parsed.quizResults = parsed.quizResults.map((result: any) => ({
				...result,
				completedAt: new Date(result.completedAt)
			}));
			
			return parsed;
		} catch (error) {
			console.error('Error loading progress from localStorage:', error);
			return defaultProgress;
		}
	},

	// Save user progress to localStorage
	saveProgress(progress: UserProgress): void {
		if (!browser) return;
		
		try {
			localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
		} catch (error) {
			console.error('Error saving progress to localStorage:', error);
		}
	},

	// Add a quiz result and update progress
	addQuizResult(result: QuizResult): void {
		const progress = this.getProgress();
		
		progress.quizResults.push(result);
		progress.totalScore += result.score;
		
		// Update completed lessons
		if (!progress.completedLessons.includes(result.lessonId)) {
			progress.completedLessons.push(result.lessonId);
		}
		
		// Update streak
		const today = new Date();
		const lastActivity = new Date(progress.lastActivityDate);
		const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
		
		if (daysDiff === 1) {
			progress.streak += 1;
		} else if (daysDiff > 1) {
			progress.streak = 1;
		}
		// If daysDiff === 0, maintain current streak (same day activity)
		
		progress.lastActivityDate = today;
		
		this.saveProgress(progress);
	},

	// Get selected language
	getSelectedLanguage(): string {
		if (!browser) return 'en';
		
		try {
			return localStorage.getItem(SELECTED_LANGUAGE_KEY) || 'en';
		} catch (error) {
			console.error('Error loading selected language:', error);
			return 'en';
		}
	},

	// Save selected language
	saveSelectedLanguage(languageCode: string): void {
		if (!browser) return;
		
		try {
			localStorage.setItem(SELECTED_LANGUAGE_KEY, languageCode);
		} catch (error) {
			console.error('Error saving selected language:', error);
		}
	},

	// Check if lesson is completed
	isLessonCompleted(lessonId: string): boolean {
		const progress = this.getProgress();
		return progress.completedLessons.includes(lessonId);
	},

	// Get quiz results for a specific lesson
	getLessonResults(lessonId: string): QuizResult[] {
		const progress = this.getProgress();
		return progress.quizResults.filter(result => result.lessonId === lessonId);
	},

	// Get best score for a lesson
	getBestScore(lessonId: string): number {
		const results = this.getLessonResults(lessonId);
		if (results.length === 0) return 0;
		
		return Math.max(...results.map(result => result.score));
	},

	// Reset all progress (for testing or user request)
	resetProgress(): void {
		if (!browser) return;
		
		try {
			localStorage.removeItem(PROGRESS_KEY);
			localStorage.removeItem(SELECTED_LANGUAGE_KEY);
		} catch (error) {
			console.error('Error resetting progress:', error);
		}
	},

	// Get completion percentage for a language
	getLanguageProgress(languageCode: string, totalLessons: number): number {
		const progress = this.getProgress();
		const completedLessonsForLanguage = progress.completedLessons.filter(
			lessonId => lessonId.startsWith(languageCode)
		);
		
		return totalLessons > 0 ? (completedLessonsForLanguage.length / totalLessons) * 100 : 0;
	}
};