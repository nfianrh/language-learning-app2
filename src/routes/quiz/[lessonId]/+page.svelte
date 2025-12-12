<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import QuizComponent from '$lib/components/QuizComponent.svelte';
	import { getLessonById } from '$lib/data/lessons.js';
	import { storageUtils } from '$lib/utils/storage.js';
	import type { Lesson, Question, QuizResult } from '$lib/types.js';

	let lesson: Lesson | null = $state(null);
	let currentQuestionIndex = $state(0);
	let selectedAnswers: { [questionId: string]: number } = $state({});
	let selectedAnswer: number | null = $state(null);
	let showResult = $state(false);
	let isCompleted = $state(false);
	let startTime = $state(Date.now());
	let questionStartTime = $state(Date.now());
	let isInitialized = $state(false);

	$effect(() => {
		const lessonId = $page.params.lessonId;
		if (lessonId && !isInitialized) {
			lesson = getLessonById(lessonId) || null;
			if (!lesson) {
				goto('/');
			} else {
				// Initialize selectedAnswer for the first question ONLY ONCE
				const firstQuestionId = lesson.questions[0]?.id;
				if (firstQuestionId) {
					selectedAnswer = selectedAnswers[firstQuestionId] ?? null;
				}
				isInitialized = true;
				console.log('✅ Quiz initialized, selectedAnswer:', selectedAnswer);
			}
		}
	});

	function handleAnswer(event: { questionId: string; selectedAnswer: number }) {
		console.group('🎯 Parent: handleAnswer called');
		console.log('Event received:', event);
		
		const { questionId, selectedAnswer: answer } = event;
		
		// Store the answer
		selectedAnswers[questionId] = answer;
		selectedAnswer = answer;
		
		console.log('📝 selectedAnswers updated:', $state.snapshot(selectedAnswers));
		console.log('🔄 selectedAnswer set to:', selectedAnswer);
		console.log('✅ Answer locked! Parent should now show continue buttons.');
		console.groupEnd();
	}

	function nextQuestion() {
		if (!lesson) return;

		if (currentQuestionIndex < lesson.questions.length - 1) {
			currentQuestionIndex++;
			// Properly restore selected answer for this question if it exists
			const currentQuestionId = lesson.questions[currentQuestionIndex].id;
			selectedAnswer = selectedAnswers[currentQuestionId] ?? null;
			showResult = false;
			questionStartTime = Date.now();
			console.log('Moved to question', currentQuestionIndex + 1, 'selectedAnswer:', selectedAnswer);
		} else {
			console.log('Quiz completed, showing results');
			completeQuiz();
		}
	}

	function showAnswer() {
		console.log('showAnswer called, selectedAnswer:', selectedAnswer);
		if (selectedAnswer === null) {
			console.log('No answer selected, cannot show result');
			return;
		}
		showResult = true;
		console.log('showResult set to true');
		// No automatic progression - wait for user to click next
	}

	function proceedToNext() {
		console.log('Proceeding to next question');
		console.log('Current question index:', currentQuestionIndex);
		console.log('Total questions:', lesson?.questions.length);
		
		if (!lesson) {
			console.log('No lesson found!');
			return;
		}
		
		if (currentQuestionIndex < lesson.questions.length - 1) {
			// Move to next question
			currentQuestionIndex++;
			// Check if the next question has already been answered
			const nextQuestionId = lesson.questions[currentQuestionIndex].id;
			selectedAnswer = selectedAnswers[nextQuestionId] ?? null;
			showResult = false; // Reset result display
			questionStartTime = Date.now();
			console.log('Moved to question', currentQuestionIndex + 1, 'selectedAnswer:', selectedAnswer);
		} else {
			// Quiz completed
			console.log('Quiz completed, showing results');
			completeQuiz();
		}
	}

	function completeQuiz() {
		if (!lesson) return;

		const endTime = Date.now();
		const totalTime = endTime - startTime;
		let correctCount = 0;

		const answerDetails = lesson.questions.map(question => {
			const selectedAnswer = selectedAnswers[question.id] ?? -1;
			const isCorrect = selectedAnswer === question.correctAnswer;
			if (isCorrect) correctCount++;

			return {
				questionId: question.id,
				selectedAnswer,
				isCorrect,
				timeSpent: 0 // We could track individual question times if needed
			};
		});

		const score = Math.round((correctCount / lesson.questions.length) * 100);

		const quizResult: QuizResult = {
			lessonId: lesson.id,
			score,
			totalQuestions: lesson.questions.length,
			correctAnswers: correctCount,
			timeSpent: totalTime,
			completedAt: new Date(),
			answers: answerDetails
		};

		storageUtils.addQuizResult(quizResult);
		isCompleted = true;

		// Navigate to results page after a short delay
		setTimeout(() => {
			goto(`/results/${lesson!.id}?score=${score}&correct=${correctCount}&total=${lesson!.questions.length}`);
		}, 2000);
	}

	function quitQuiz() {
		if (confirm('Apakah Anda yakin ingin keluar? Progres Anda akan hilang.')) {
			goto('/');
		}
	}

	function getCurrentQuestion(): Question | null {
		if (!lesson || currentQuestionIndex >= lesson.questions.length) return null;
		return lesson.questions[currentQuestionIndex];
	}
</script>

<svelte:head>
	<title>{lesson?.title || 'Kuis'} - Aplikasi Belajar Bahasa</title>
</svelte:head>

<div class="container">
	{#if lesson}
		<div class="quiz-header-actions">
			<button 
				class="btn btn-secondary" 
				onclick={(e) => {
					e.preventDefault();
					e.stopPropagation();
					quitQuiz();
				}}
				type="button"
			>
				← Kembali ke Beranda
			</button>
			<h1 class="lesson-title">{lesson.title}</h1>
		</div>

		{#if !isCompleted}
			{@const currentQuestion = getCurrentQuestion()}
			{#if currentQuestion}
				<QuizComponent
					question={currentQuestion}
					bind:selectedAnswer
					{showResult}
					questionNumber={currentQuestionIndex + 1}
					totalQuestions={lesson.questions.length}
					onanswer={handleAnswer}
				/>

				<div class="quiz-actions">
					<!-- Enhanced Debug info for parent component -->
					<div style="background: #e3f2fd; padding: 15px; margin-bottom: 20px; border-radius: 12px; font-size: 13px; color: #1565c0; border: 1px solid #2196f3;">
						<div style="font-weight: bold; margin-bottom: 8px;">📊 PARENT DEBUG PANEL</div>
						<div style="background: #fff; padding: 8px; border-radius: 6px; margin-bottom: 8px;">
							<strong>State:</strong> selectedAnswer = {selectedAnswer} | showResult = {showResult}
						</div>
						<div style="background: #fff; padding: 8px; border-radius: 6px; margin-bottom: 8px;">
							<strong>Question:</strong> {currentQuestion.id} (#{currentQuestionIndex + 1})
						</div>
						<div style="background: #fff; padding: 8px; border-radius: 6px;">
							<strong>UI Condition:</strong> 
							{#if selectedAnswer !== null && !showResult}
								<span style="color: #4caf50; font-weight: bold;">✅ SHOULD SHOW BUTTONS</span>
							{:else if selectedAnswer === null}
								<span style="color: #ff9800;">⚠️ Waiting for answer</span>
							{:else if showResult}
								<span style="color: #2196f3;">👁️ Showing result</span>
							{/if}
						</div>
					</div>
								
					{#if selectedAnswer !== null && !showResult}
						<div class="answer-locked">
							<p>✅ Jawaban terkunci: {String.fromCharCode(65 + selectedAnswer)}</p>
							<div class="locked-actions">
								<button 
									class="btn btn-primary" 
									onclick={() => {
										console.log('🔍 Check answer button clicked');
										showAnswer();
									}}
									type="button"
								>
									🔍 Cek Jawaban
								</button>
								<button 
									class="btn btn-success" 
									onclick={(e) => {
										e.preventDefault();
										e.stopPropagation();
										console.log('➡️ Skip check, proceeding to next question');
										proceedToNext();
									}}
									type="button"
								>
									{#if currentQuestionIndex < lesson.questions.length - 1}
										➡️ Lanjut Tanpa Cek
									{:else}
										🏁 Selesai
									{/if}
								</button>
							</div>
						</div>
					{:else if selectedAnswer === null}
						<div class="waiting-answer">
							<p style="color: #666; text-align: center; padding: 20px;">⏳ Pilih jawaban untuk melanjutkan...</p>
						</div>
					{:else if showResult}
						<div class="result-info">
							{#if selectedAnswer === currentQuestion.correctAnswer}
								<div class="result-message correct">✅ Benar!</div>
							{:else}
								<div class="result-message incorrect">❌ Salah</div>
								<div class="correct-answer-info">
									<p>Jawaban yang benar: {String.fromCharCode(65 + currentQuestion.correctAnswer)}</p>
								</div>
							{/if}
							
							{#if currentQuestion.explanation}
								<div class="explanation-info">
									<p><strong>💡 Penjelasan:</strong> {currentQuestion.explanation}</p>
								</div>
							{/if}
							
							<button 
								class="btn btn-success" 
								onclick={(e) => {
									e.preventDefault();
									e.stopPropagation();
									console.log('Next button clicked!');
									proceedToNext();
								}}
								type="button"
							>
								{#if currentQuestionIndex < lesson.questions.length - 1}
									➡️ Pertanyaan Selanjutnya
								{:else}
									🏁 Selesai
								{/if}
							</button>
						</div>
					{/if}
				</div>
			{/if}
		{:else}
			<div class="completion-message">
				<div class="success-icon">🎉</div>
				<h2>Kuis Selesai!</h2>
				<p>Mengalihkan ke hasil...</p>
			</div>
		{/if}
	{:else}
		<div class="loading">
			<h2>Memuat pelajaran...</h2>
		</div>
	{/if}
</div>

<style>
	.quiz-header-actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30px;
		flex-wrap: wrap;
		gap: 15px;
	}

	.lesson-title {
		color: white;
		margin: 0;
		font-size: 1.8rem;
		text-align: center;
		flex: 1;
	}

	.quiz-actions {
		margin-top: 30px;
		text-align: center;
	}

	.result-info {
		margin-top: 20px;
	}

	.result-message {
		font-size: 1.2rem;
		font-weight: 600;
		padding: 15px;
		border-radius: 8px;
		display: inline-block;
	}

	.result-message.correct {
		color: #2e7d32;
		background: #e8f5e8;
	}

	.result-message.incorrect {
		color: #c62828;
		background: #ffebee;
	}

	.processing-answer {
		margin-top: 20px;
		padding: 15px;
		background: #f0f8ff;
		border-radius: 8px;
		color: #1976d2;
		font-weight: 500;
	}

	.next-question-info {
		margin-top: 15px;
		padding: 10px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 6px;
		font-size: 0.9rem;
		color: #666;
	}

	.answer-locked {
		margin-top: 20px;
		padding: 20px;
		background: #e8f5e8;
		border: 2px solid #4CAF50;
		border-radius: 12px;
		text-align: center;
	}

	.answer-locked p {
		margin: 0 0 15px 0;
		font-weight: 600;
		color: #2e7d32;
		font-size: 1.1rem;
	}

	.locked-actions {
		display: flex;
		gap: 12px;
		justify-content: center;
		flex-wrap: wrap;
	}

	.correct-answer-info {
		margin-top: 10px;
		padding: 10px;
		background: #fff3cd;
		border-radius: 6px;
		color: #856404;
		font-weight: 500;
	}

	.explanation-info {
		margin-top: 15px;
		padding: 15px;
		background: #f8f9fa;
		border-radius: 8px;
		border-left: 4px solid #4CAF50;
		text-align: left;
	}

	.explanation-info p {
		margin: 0;
		color: #666;
		line-height: 1.5;
	}

	.completion-message {
		text-align: center;
		padding: 60px 20px;
		background: white;
		border-radius: 16px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	}

	.success-icon {
		font-size: 4rem;
		margin-bottom: 20px;
	}

	.completion-message h2 {
		color: #4CAF50;
		margin: 0 0 15px 0;
		font-size: 2rem;
	}

	.completion-message p {
		color: #666;
		font-size: 1.1rem;
		margin: 0;
	}

	.loading {
		text-align: center;
		padding: 60px 20px;
		color: white;
	}

	@media (max-width: 768px) {
		.quiz-header-actions {
			flex-direction: column;
			text-align: center;
		}

		.lesson-title {
			font-size: 1.5rem;
		}
	}
</style>