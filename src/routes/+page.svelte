<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { userProgress, selectedLanguage, availableLanguages, currentLanguageLessons, setSelectedLanguage } from '$lib/stores/index.js';
	import { storageUtils } from '$lib/utils/storage.js';
	import type { Language, Lesson, UserProgress } from '$lib/types.js';

	let selectedLang = $state('');
	let languages: Language[] = $state([]);
	let lessons: Lesson[] = $state([]);
	let progress: UserProgress = $state({ completedLessons: [], totalScore: 0, streak: 0, lastActivityDate: new Date(), quizResults: [] });

	onMount(() => {
		// Subscribe to stores
		userProgress.subscribe(value => progress = value);
		selectedLanguage.subscribe(value => selectedLang = value);
		availableLanguages.subscribe(value => languages = value);
		currentLanguageLessons.subscribe(value => lessons = value);
	});

	function handleLanguageChange(event: Event) {
		const target = event.target as HTMLSelectElement;
		setSelectedLanguage(target.value);
	}

	function startLesson(lessonId: string) {
		goto(`/quiz/${lessonId}`);
	}

	function getLessonProgress(lessonId: string) {
		const results = storageUtils.getLessonResults(lessonId);
		if (results.length === 0) return { completed: false, bestScore: 0 };
		
		const bestScore = Math.max(...results.map(r => r.score));
		return { completed: storageUtils.isLessonCompleted(lessonId), bestScore };
	}

	function getDifficultyColor(difficulty: string) {
		switch (difficulty) {
			case 'beginner': return '#4CAF50';
			case 'intermediate': return '#FF9800';
			case 'advanced': return '#F44336';
			default: return '#757575';
		}
	}

	function getDifficultyLabel(difficulty: string) {
		switch (difficulty) {
			case 'beginner': return 'Pemula';
			case 'intermediate': return 'Menengah';
			case 'advanced': return 'Lanjutan';
			default: return difficulty;
		}
	}

	function resetProgress() {
		if (confirm('Apakah Anda yakin ingin mereset semua progres? Tindakan ini tidak dapat dibatalkan.')) {
			storageUtils.resetProgress();
			location.reload();
		}
	}
</script>

<svelte:head>
	<title>Aplikasi Belajar Bahasa</title>
</svelte:head>

<div class="container">
	<header class="header">
		<h1>🌍 Aplikasi Belajar Bahasa</h1>
		<p>Belajar bahasa baru dengan kuis interaktif!</p>
	</header>

	<div class="stats-card card">
		<div class="stats-grid">
			<div class="stat">
				<div class="stat-value">{progress.completedLessons.length}</div>
				<div class="stat-label">Pelajaran Selesai</div>
			</div>
			<div class="stat">
				<div class="stat-value">{progress.totalScore}</div>
				<div class="stat-label">Total Skor</div>
			</div>
			<div class="stat">
				<div class="stat-value">{progress.streak}</div>
				<div class="stat-label">Streak Harian</div>
			</div>
		</div>
	</div>

	<div class="language-selector card">
		<h2>Pilih Bahasa Anda</h2>
		<div class="language-grid">
			{#each languages as language}
				<button 
					class="language-card {selectedLang === language.code ? 'active' : ''}"
					type="button"
						onclick={() => setSelectedLanguage(language.code)}
				>
					<div class="language-flag">{language.flag}</div>
					<div class="language-name">{language.name}</div>
					<div class="language-progress">
						{progress.completedLessons.filter((id: string) => id.startsWith(language.code)).length} / {language.lessons.length} pelajaran
					</div>
				</button>
			{/each}
		</div>
	</div>

	{#if selectedLang && lessons.length > 0}
		<div class="lessons-section card">
			<h2>📚 Pelajaran Tersedia</h2>
			<div class="lessons-grid">
				{#each lessons as lesson}
					{@const lessonProgress = getLessonProgress(lesson.id)}
					<div class="lesson-card">
						<div class="lesson-header">
							<h3>{lesson.title}</h3>
							{#if lessonProgress.completed}
								<span class="completion-badge">✅</span>
							{/if}
						</div>
						<p class="lesson-description">{lesson.description}</p>
						<div class="lesson-meta">
							<span 
								class="difficulty-badge" 
								style="background-color: {getDifficultyColor(lesson.difficulty)}"
							>
								{getDifficultyLabel(lesson.difficulty)}
							</span>
							<span class="question-count">{lesson.questions.length} pertanyaan</span>
						</div>
						{#if lessonProgress.completed}
							<div class="best-score">Skor Terbaik: {lessonProgress.bestScore}%</div>
						{/if}
						<button 
							class="btn btn-primary lesson-start-btn"
									onclick={() => startLesson(lesson.id)}
						>
							{lessonProgress.completed ? 'Latihan Lagi' : 'Mulai Pelajaran'}
						</button>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	<div class="actions card">
		<button class="btn btn-secondary" onclick={resetProgress}>
			🔄 Reset Progres
		</button>
	</div>
</div>

<style>
	.header {
		text-align: center;
		margin-bottom: 30px;
		color: white;
	}

	.header h1 {
		margin: 0 0 10px 0;
		font-size: 2.5rem;
		font-weight: 700;
	}

	.header p {
		margin: 0;
		font-size: 1.2rem;
		opacity: 0.9;
	}

	.stats-card {
		margin-bottom: 30px;
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 20px;
	}

	.stat {
		text-align: center;
	}

	.stat-value {
		font-size: 2rem;
		font-weight: 700;
		color: #4CAF50;
		margin-bottom: 5px;
	}

	.stat-label {
		color: #666;
		font-size: 0.9rem;
	}

	.language-selector h2 {
		margin-top: 0;
		margin-bottom: 20px;
		color: #333;
	}

	.language-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 15px;
	}

	.language-card {
		padding: 20px;
		border: 2px solid #e0e0e0;
		border-radius: 12px;
		background: white;
		cursor: pointer;
		transition: all 0.2s ease;
		text-align: center;
	}

	.language-card:hover {
		border-color: #4CAF50;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
	}

	.language-card.active {
		border-color: #4CAF50;
		background: #f8fff8;
		box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
	}

	.language-flag {
		font-size: 2rem;
		margin-bottom: 10px;
	}

	.language-name {
		font-size: 1.2rem;
		font-weight: 600;
		margin-bottom: 5px;
		color: #333;
	}

	.language-progress {
		font-size: 0.9rem;
		color: #666;
	}

	.lessons-section h2 {
		margin-top: 0;
		margin-bottom: 20px;
		color: #333;
	}

	.lessons-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 20px;
	}

	.lesson-card {
		padding: 20px;
		border: 1px solid #e0e0e0;
		border-radius: 12px;
		background: #f9f9f9;
		transition: all 0.2s ease;
	}

	.lesson-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	}

	.lesson-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10px;
	}

	.lesson-header h3 {
		margin: 0;
		color: #333;
		font-size: 1.3rem;
	}

	.completion-badge {
		font-size: 1.2rem;
	}

	.lesson-description {
		color: #666;
		margin-bottom: 15px;
		line-height: 1.4;
	}

	.lesson-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 15px;
	}

	.difficulty-badge {
		padding: 4px 8px;
		border-radius: 12px;
		color: white;
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
	}

	.question-count {
		color: #666;
		font-size: 0.9rem;
	}

	.best-score {
		color: #4CAF50;
		font-weight: 600;
		margin-bottom: 15px;
		font-size: 0.9rem;
	}

	.lesson-start-btn {
		width: 100%;
	}

	.actions {
		text-align: center;
		margin-top: 30px;
	}

	@media (max-width: 768px) {
		.header h1 {
			font-size: 2rem;
		}

		.stats-grid {
			grid-template-columns: repeat(3, 1fr);
		}

		.language-grid {
			grid-template-columns: 1fr;
		}

		.lessons-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
