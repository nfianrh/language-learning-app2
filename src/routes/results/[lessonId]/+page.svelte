<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { getLessonById } from '$lib/data/lessons.js';
	import { storageUtils } from '$lib/utils/storage.js';
	import type { Lesson, QuizResult } from '$lib/types.js';

	let lesson: Lesson | null = $state(null);
	let quizResults: QuizResult[] = $state([]);
	let currentResult: QuizResult | null = $state(null);
	let score = $state(0);
	let correctAnswers = $state(0);
	let totalQuestions = $state(0);

	onMount(() => {
		const lessonId = $page.params.lessonId;
		const urlParams = $page.url.searchParams;
		
		if (lessonId) {
			lesson = getLessonById(lessonId) || null;
			if (!lesson) {
				goto('/');
				return;
			}

			// Get all results for this lesson
			quizResults = storageUtils.getLessonResults(lessonId);
			
			// Get current result from URL params or latest result
			score = parseInt(urlParams.get('score') || '0');
			correctAnswers = parseInt(urlParams.get('correct') || '0');
			totalQuestions = parseInt(urlParams.get('total') || '0');

			// Find the most recent result
			if (quizResults.length > 0) {
				currentResult = quizResults[quizResults.length - 1];
			}
		}
	});

	function getScoreCategory(score: number) {
		if (score >= 90) return { label: 'Luar Biasa!', color: '#4CAF50', emoji: '🌟' };
		if (score >= 80) return { label: 'Bagus Sekali!', color: '#8BC34A', emoji: '🎉' };
		if (score >= 70) return { label: 'Bagus!', color: '#FF9800', emoji: '👍' };
		if (score >= 60) return { label: 'Lumayan!', color: '#FF9800', emoji: '😊' };
		return { label: 'Terus berlatih!', color: '#F44336', emoji: '💪' };
	}

	function retakeLesson() {
		if (lesson) {
			goto(`/quiz/${lesson.id}`);
		}
	}

	function goHome() {
		goto('/');
	}

	function formatDate(date: Date) {
		return new Intl.DateTimeFormat('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}).format(date);
	}

	function formatTime(milliseconds: number) {
		const seconds = Math.floor(milliseconds / 1000);
		const minutes = Math.floor(seconds / 60);
		const remainingSeconds = seconds % 60;
		
		if (minutes > 0) {
			return `${minutes}m ${remainingSeconds}s`;
		}
		return `${remainingSeconds}s`;
	}

	function getBestScore() {
		if (quizResults.length === 0) return 0;
		return Math.max(...quizResults.map(result => result.score));
	}

	function getAverageScore() {
		if (quizResults.length === 0) return 0;
		const total = quizResults.reduce((sum, result) => sum + result.score, 0);
		return Math.round(total / quizResults.length);
	}
</script>

<svelte:head>
	<title>Hasil Kuis - {lesson?.title || 'Pelajaran'}</title>
</svelte:head>

<div class="container">
	{#if lesson}
		<div class="results-header">
			<h1>📊 Hasil Kuis</h1>
			<h2 class="lesson-title">{lesson.title}</h2>
		</div>

		{@const scoreCategory = getScoreCategory(score)}
		<div class="main-result card">
			<div class="score-display">
				<div class="score-circle" style="border-color: {scoreCategory.color}">
					<div class="score-percentage" style="color: {scoreCategory.color}">
						{score}%
					</div>
				</div>
				<div class="score-info">
					<div class="score-category" style="color: {scoreCategory.color}">
						{scoreCategory.emoji} {scoreCategory.label}
					</div>
					<div class="score-details">
						{correctAnswers} out of {totalQuestions} correct
					</div>
				</div>
			</div>

			{#if currentResult}
				<div class="quiz-stats">
					<div class="stat">
						<div class="stat-label">Waktu yang Dibutuhkan</div>
						<div class="stat-value">{formatTime(currentResult.timeSpent)}</div>
					</div>
					<div class="stat">
						<div class="stat-label">Diselesaikan</div>
						<div class="stat-value">{formatDate(currentResult.completedAt)}</div>
					</div>
				</div>
			{/if}
		</div>

		{#if quizResults.length > 1}
			<div class="progress-stats card">
				<h3>📈 Progres Anda</h3>
				<div class="progress-grid">
					<div class="progress-item">
						<div class="progress-label">Percobaan</div>
						<div class="progress-value">{quizResults.length}</div>
					</div>
					<div class="progress-item">
						<div class="progress-label">Skor Terbaik</div>
						<div class="progress-value">{getBestScore()}%</div>
					</div>
					<div class="progress-item">
						<div class="progress-label">Skor Rata-rata</div>
						<div class="progress-value">{getAverageScore()}%</div>
					</div>
				</div>
			</div>

			<div class="history card">
				<h3>📋 Percobaan Sebelumnya</h3>
				<div class="history-list">
					{#each quizResults.slice().reverse() as result, index}
						<div class="history-item {index === 0 ? 'current' : ''}">
							<div class="history-score" style="color: {getScoreCategory(result.score).color}">
								{result.score}%
							</div>
							<div class="history-details">
								<div class="history-date">{formatDate(result.completedAt)}</div>
								<div class="history-stats">
									{result.correctAnswers}/{result.totalQuestions} correct • {formatTime(result.timeSpent)}
								</div>
							</div>
							{#if index === 0}
								<div class="current-badge">Terbaru</div>
							{/if}
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<div class="actions">
			<button class="btn btn-primary" on:click={retakeLesson}>
				🔄 Latihan Lagi
			</button>
			<button class="btn btn-secondary" on:click={goHome}>
				🏠 Kembali ke Beranda
			</button>
		</div>
	{:else}
		<div class="loading">
			<h2>Memuat hasil...</h2>
		</div>
	{/if}
</div>

<style>
	.results-header {
		text-align: center;
		margin-bottom: 30px;
		color: white;
	}

	.results-header h1 {
		margin: 0 0 10px 0;
		font-size: 2.2rem;
	}

	.lesson-title {
		margin: 0;
		font-size: 1.4rem;
		opacity: 0.9;
	}

	.main-result {
		text-align: center;
		padding: 40px 30px;
		margin-bottom: 30px;
	}

	.score-display {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;
		margin-bottom: 30px;
	}

	.score-circle {
		width: 120px;
		height: 120px;
		border: 8px solid;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: white;
	}

	.score-percentage {
		font-size: 2.5rem;
		font-weight: 700;
	}

	.score-category {
		font-size: 1.5rem;
		font-weight: 600;
		margin-bottom: 5px;
	}

	.score-details {
		color: #666;
		font-size: 1.1rem;
	}

	.quiz-stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
		gap: 20px;
		padding-top: 20px;
		border-top: 1px solid #e0e0e0;
	}

	.stat {
		text-align: center;
	}

	.stat-label {
		color: #666;
		font-size: 0.9rem;
		margin-bottom: 5px;
	}

	.stat-value {
		font-size: 1.2rem;
		font-weight: 600;
		color: #333;
	}

	.progress-stats h3 {
		margin-top: 0;
		margin-bottom: 20px;
		color: #333;
	}

	.progress-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
		gap: 20px;
	}

	.progress-item {
		text-align: center;
		padding: 15px;
		background: #f8f9fa;
		border-radius: 8px;
	}

	.progress-label {
		color: #666;
		font-size: 0.9rem;
		margin-bottom: 5px;
	}

	.progress-value {
		font-size: 1.5rem;
		font-weight: 700;
		color: #4CAF50;
	}

	.history h3 {
		margin-top: 0;
		margin-bottom: 20px;
		color: #333;
	}

	.history-list {
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	.history-item {
		display: flex;
		align-items: center;
		gap: 15px;
		padding: 15px;
		background: #f8f9fa;
		border-radius: 8px;
		border: 2px solid transparent;
	}

	.history-item.current {
		border-color: #4CAF50;
		background: #f8fff8;
	}

	.history-score {
		font-size: 1.3rem;
		font-weight: 700;
		min-width: 60px;
	}

	.history-details {
		flex: 1;
	}

	.history-date {
		font-weight: 600;
		color: #333;
		margin-bottom: 3px;
	}

	.history-stats {
		color: #666;
		font-size: 0.9rem;
	}

	.current-badge {
		background: #4CAF50;
		color: white;
		padding: 4px 8px;
		border-radius: 12px;
		font-size: 0.8rem;
		font-weight: 600;
	}

	.actions {
		display: flex;
		justify-content: center;
		gap: 15px;
		margin-top: 30px;
		flex-wrap: wrap;
	}

	.loading {
		text-align: center;
		padding: 60px 20px;
		color: white;
	}

	@media (max-width: 768px) {
		.main-result {
			padding: 30px 20px;
		}

		.score-circle {
			width: 100px;
			height: 100px;
		}

		.score-percentage {
			font-size: 2rem;
		}

		.score-category {
			font-size: 1.3rem;
		}

		.quiz-stats {
			grid-template-columns: 1fr 1fr;
		}

		.progress-grid {
			grid-template-columns: repeat(3, 1fr);
		}

		.history-item {
			flex-direction: column;
			text-align: center;
			gap: 10px;
		}

		.actions {
			flex-direction: column;
		}
	}
</style>