import { writable, derived } from 'svelte/store';
import type { UserProgress, Language, Lesson } from '../types.js';
import { storageUtils } from '../utils/storage.js';
import { languages } from '../data/lessons.js';

// User progress store
export const userProgress = writable<UserProgress>(storageUtils.getProgress());

// Selected language store
export const selectedLanguage = writable<string>(storageUtils.getSelectedLanguage());

// Available languages store
export const availableLanguages = writable<Language[]>(languages);

// Current language lessons (derived from selected language)
export const currentLanguageLessons = derived(
	[selectedLanguage, availableLanguages],
	([$selectedLanguage, $availableLanguages]) => {
		const language = $availableLanguages.find(lang => lang.code === $selectedLanguage);
		return language ? language.lessons : [];
	}
);

// Current language info
export const currentLanguageInfo = derived(
	[selectedLanguage, availableLanguages],
	([$selectedLanguage, $availableLanguages]) => {
		return $availableLanguages.find(lang => lang.code === $selectedLanguage);
	}
);

// Update selected language and persist to localStorage
export function setSelectedLanguage(languageCode: string) {
	selectedLanguage.set(languageCode);
	storageUtils.saveSelectedLanguage(languageCode);
}

// Update user progress and persist to localStorage
export function updateProgress(progress: UserProgress) {
	userProgress.set(progress);
	storageUtils.saveProgress(progress);
}

// Subscribe to changes and persist progress
userProgress.subscribe((progress) => {
	storageUtils.saveProgress(progress);
});