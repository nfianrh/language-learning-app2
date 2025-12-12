<script lang="ts">
	import type { Question } from '$lib/types.js';
	
	interface Props {
		question: Question;
		selectedAnswer: number | null;
		showResult: boolean;
		questionNumber: number;
		totalQuestions: number;
		onanswer?: (event: { questionId: string; selectedAnswer: number }) => void;
	}
	
	let { question, selectedAnswer = $bindable(), showResult, questionNumber, totalQuestions, onanswer }: Props = $props();
	
	// Internal state that won't be overridden by parent
	let internalSelectedAnswer: number | null = $state(null);
	let isLocked = $state(false);
	let currentQuestionId = $state(question.id);
	
	// Initialize state when component mounts or question changes ONLY
	$effect(() => {
		if (currentQuestionId !== question.id) {
			// New question - reset state
			console.group(`🔄 QuizComponent: Question Changed`);
			console.log(`Previous: ${currentQuestionId} → Current: ${question.id}`);
			console.log(`Resetting state for new question...`);
			
			currentQuestionId = question.id;
			// Reset internal state for new question
			internalSelectedAnswer = null;
			isLocked = false;
			// Initialize from parent if it has a value (for question navigation)
			if (selectedAnswer !== null) {
				internalSelectedAnswer = selectedAnswer;
				isLocked = true; // If parent has answer, it was previously locked
			}
			
			console.log(`New state:`, {
				internalSelectedAnswer,
				isLocked,
				parentSelectedAnswer: selectedAnswer
			});
			console.groupEnd();
		}
		// CRITICAL: Do NOT sync with parent state during same question - this was causing the loop
	});
	
	function selectAnswer(answerIndex: number) {
		console.group(`🎯 QuizComponent: Answer Selection Attempt`);
		console.log(`🔥 User clicked option ${String.fromCharCode(65 + answerIndex)} (index: ${answerIndex})`);
		console.log(`🔍 Current state BEFORE selection:`, {
			questionId: question.id,
			internalSelectedAnswer,
			parentSelectedAnswer: selectedAnswer,
			isLocked,
			showResult
		});
		
		// Check if already showing result
		if (showResult) {
			console.warn('🙅 BLOCKED: Result is already showing - no changes allowed');
			console.groupEnd();
			return;
		}
		
		// Check if already locked to a different answer
		if (isLocked && internalSelectedAnswer !== null && internalSelectedAnswer !== answerIndex) {
			const lockedOption = String.fromCharCode(65 + internalSelectedAnswer);
			console.warn(`🔒 BLOCKED: Answer already locked to option ${lockedOption} (${internalSelectedAnswer})`);
			console.groupEnd();
			return;
		}
		
		// LOCK THE ANSWER - this is the critical part
		console.log('🚀 PROCEEDING WITH LOCK...');
		
		// Step 1: Set internal state first
		internalSelectedAnswer = answerIndex;
		isLocked = true;
		
		console.log('🔒 Step 1: Internal state locked:', { internalSelectedAnswer, isLocked });
		
		// Step 2: Update parent's bound state
		selectedAnswer = answerIndex;
		
		console.log('🔄 Step 2: Parent state updated:', { selectedAnswer });
		
		console.log(`✅ SUCCESS: Answer locked to option ${String.fromCharCode(65 + answerIndex)}!`);
		console.log(`🔒 Final locked state:`, {
			internalSelectedAnswer,
			selectedAnswer,
			isLocked
		});
		
		// Step 3: Always notify parent component immediately
		if (onanswer) {
			console.log(`📤 Step 3: Notifying parent component...`);
			onanswer({ questionId: question.id, selectedAnswer: answerIndex });
			console.log(`📨 Parent notified - should show continue button now!`);
		} else {
			console.warn('⚠️ No onanswer callback provided!');
		}
		
		console.groupEnd();
	}
	
	function getOptionClass(index: number) {
		// Use internal state for visual feedback
		const selected = internalSelectedAnswer;
		
		// When not showing results yet, just show selected state
		if (!showResult) {
			return selected === index ? 'selected' : '';
		}
		
		// When showing results, prioritize correct/incorrect over selected
		if (index === question.correctAnswer) {
			return 'correct';
		}
		
		if (selected === index && index !== question.correctAnswer) {
			return 'incorrect';
		}
		
		// For other options when showing results
		return '';
	}
</script>

<div class="quiz-container">
	<div class="quiz-header">
		<div class="progress-bar">
			<div class="progress-fill" style="width: {(questionNumber / totalQuestions) * 100}%"></div>
		</div>
		<div class="question-counter">
			Pertanyaan {questionNumber} dari {totalQuestions}
		</div>
	</div>

	<div class="question-card">
		<!-- Enhanced Debug Info -->
		<div style="background: linear-gradient(135deg, #f0f8ff, #e6f3ff); padding: 15px; margin-bottom: 20px; border-radius: 12px; font-size: 13px; color: #2c3e50; border: 1px solid #3498db; box-shadow: 0 2px 4px rgba(52, 152, 219, 0.1);">
			<div style="font-weight: bold; color: #2980b9; margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
				🔍 DEBUG PANEL - Question #{questionNumber}
				<span style="background: #3498db; color: white; padding: 2px 8px; border-radius: 12px; font-size: 11px;">{question.id}</span>
			</div>
			
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 10px;">
				<div style="background: #fff; padding: 8px; border-radius: 6px; border-left: 3px solid #e74c3c;">
					<strong style="color: #e74c3c;">🎯 Internal State:</strong><br/>
					Selected: <code style="background: #f8f9fa; padding: 2px 4px; border-radius: 3px;">{internalSelectedAnswer !== null ? String.fromCharCode(65 + internalSelectedAnswer) + ` (${internalSelectedAnswer})` : 'None'}</code><br/>
					Locked: <code style="background: {isLocked ? '#d4edda' : '#f8d7da'}; color: {isLocked ? '#155724' : '#721c24'}; padding: 2px 4px; border-radius: 3px;">{isLocked ? '🔒 YES' : '🔓 NO'}</code>
				</div>
				
				<div style="background: #fff; padding: 8px; border-radius: 6px; border-left: 3px solid #f39c12;">
					<strong style="color: #f39c12;">👨‍👩‍👧‍👦 Parent State:</strong><br/>
					Selected: <code style="background: #f8f9fa; padding: 2px 4px; border-radius: 3px;">{selectedAnswer !== null ? String.fromCharCode(65 + selectedAnswer) + ` (${selectedAnswer})` : 'None'}</code><br/>
					Result: <code style="background: {showResult ? '#d4edda' : '#f8f9fa'}; color: {showResult ? '#155724' : '#6c757d'}; padding: 2px 4px; border-radius: 3px;">{showResult ? '👁️ SHOWN' : '👁️‍🗨️ HIDDEN'}</code>
				</div>
			</div>
			
			<div style="background: #fff; padding: 10px; border-radius: 6px; margin-top: 8px;">
				<strong style="color: #8e44ad;">🎨 Option Classes:</strong>
				<div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px;">
					{#each question.options as option, index}
						{@const optionClass = getOptionClass(index)}
						{@const isThisLocked = isLocked && internalSelectedAnswer === index}
						<span style="background: {optionClass === 'selected' ? '#d4edda' : optionClass === 'correct' ? '#d1ecf1' : optionClass === 'incorrect' ? '#f8d7da' : '#f8f9fa'}; color: {optionClass === 'selected' ? '#155724' : optionClass === 'correct' ? '#0c5460' : optionClass === 'incorrect' ? '#721c24' : '#6c757d'}; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold;">
							{String.fromCharCode(65 + index)}: {optionClass || 'default'}{isThisLocked ? ' 🔒' : ''}
						</span>
					{/each}
				</div>
			</div>
			
			{#if isLocked}
				<div style="background: #d4edda; color: #155724; padding: 8px; border-radius: 6px; margin-top: 8px; text-align: center; font-weight: bold;">
					✅ ANSWER LOCKED! Click "Cek Jawaban" to proceed.
				</div>
			{:else}
				<div style="background: #fff3cd; color: #856404; padding: 8px; border-radius: 6px; margin-top: 8px; text-align: center; font-weight: bold;">
					⏳ Waiting for answer selection...
				</div>
			{/if}
		</div>
		
		<h2 class="question-text">{question.question}</h2>
		
		<div class="options-container">
			{#each question.options as option, index}
				<button
					class="option-button {getOptionClass(index)} {isLocked && internalSelectedAnswer === index ? 'locked' : ''}"
					onclick={(e) => {
						e.preventDefault();
						e.stopPropagation();
						console.log(`💆 Button clicked for option ${index}`);
						selectAnswer(index);
					}}
					disabled={showResult}
					type="button"
				>
					<span class="option-letter">{String.fromCharCode(65 + index)}</span>
					<span class="option-text">{option}</span>
					{#if showResult && index === question.correctAnswer}
						<span class="option-icon">✓</span>
					{:else if showResult && selectedAnswer === index && index !== question.correctAnswer}
						<span class="option-icon">✗</span>
					{/if}
				</button>
			{/each}
		</div>

		{#if showResult && question.explanation}
			<div class="explanation">
				<h4>💡 Penjelasan</h4>
				<p>{question.explanation}</p>
			</div>
		{/if}
	</div>
</div>

<style>
	.quiz-container {
		max-width: 700px;
		margin: 0 auto;
	}

	.quiz-header {
		margin-bottom: 30px;
	}

	.progress-bar {
		width: 100%;
		height: 8px;
		background: #e0e0e0;
		border-radius: 4px;
		overflow: hidden;
		margin-bottom: 10px;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, #4CAF50, #45a049);
		transition: width 0.3s ease;
	}

	.question-counter {
		text-align: center;
		color: #666;
		font-size: 0.9rem;
	}

	.question-card {
		background: white;
		border-radius: 16px;
		padding: 30px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	}

	.question-text {
		margin: 0 0 30px 0;
		color: #333;
		font-size: 1.4rem;
		line-height: 1.5;
		text-align: center;
	}

	.options-container {
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	.option-button {
		display: flex;
		align-items: center;
		padding: 16px 20px;
		border: 2px solid #e0e0e0;
		border-radius: 12px;
		background: white;
		cursor: pointer;
		transition: all 0.2s ease;
		text-align: left;
		font-size: 1rem;
		min-height: 60px;
		pointer-events: auto;
		position: relative;
		z-index: 1;
	}

	.option-button:hover:not(:disabled) {
		border-color: #4CAF50;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
	}

	.option-button:disabled {
		cursor: not-allowed;
	}

	.option-button.selected {
		border-color: #4CAF50;
		background: #e8f5e8;
		color: #2e7d32;
		box-shadow: 0 2px 8px rgba(76, 175, 80, 0.3);
		position: relative;
		transform: none; /* Prevent transform on selected state */
	}
	
	.option-button.locked {
		pointer-events: none; /* Prevent clicking on locked buttons */
		border-color: #4CAF50 !important;
		background: #e8f5e8 !important;
		color: #2e7d32 !important;
		box-shadow: 0 2px 8px rgba(76, 175, 80, 0.5) !important;
	}
	
	.option-button.selected.locked::after {
		content: '🔒';
		position: absolute;
		top: 8px;
		right: 12px;
		font-size: 0.8rem;
		opacity: 0.9;
		color: #2e7d32;
		font-weight: bold;
	}

	.option-button.correct {
		border-color: #4CAF50;
		background: #f8fff8;
		color: #2e7d32;
	}

	.option-button.incorrect {
		border-color: #f44336;
		background: #fff8f8;
		color: #c62828;
	}

	.option-letter {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		background: #f0f0f0;
		border-radius: 50%;
		font-weight: 600;
		margin-right: 16px;
		flex-shrink: 0;
		pointer-events: none;
	}

	.option-text {
		flex: 1;
		line-height: 1.4;
		pointer-events: none;
	}

	.option-icon {
		font-size: 1.2rem;
		font-weight: bold;
		margin-left: 10px;
		pointer-events: none;
	}

	.option-button.selected .option-letter {
		background: #4CAF50;
		color: white;
	}

	.option-button.correct .option-letter {
		background: #4CAF50;
		color: white;
	}

	.option-button.incorrect .option-letter {
		background: #f44336;
		color: white;
	}

	.explanation {
		margin-top: 25px;
		padding: 20px;
		background: #f8f9fa;
		border-radius: 12px;
		border-left: 4px solid #4CAF50;
	}

	.explanation h4 {
		margin: 0 0 10px 0;
		color: #4CAF50;
		font-size: 1.1rem;
	}

	.explanation p {
		margin: 0;
		color: #666;
		line-height: 1.5;
	}

	@media (max-width: 768px) {
		.question-card {
			padding: 20px;
		}

		.question-text {
			font-size: 1.2rem;
		}

		.option-button {
			padding: 12px 16px;
			min-height: 50px;
		}

		.option-letter {
			width: 28px;
			height: 28px;
			margin-right: 12px;
		}
	}
</style>