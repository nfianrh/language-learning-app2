import type { Language, Lesson, Question } from '../types.js';

// Expanded English questions
const englishQuestions: Question[] = [
	// Greetings
	{
		id: 'en-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in English?',
		options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
		correctAnswer: 0,
		explanation: 'Hello is the common greeting in English, equivalent to "Halo" in Indonesian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'en-006',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in English?',
		options: ['Good night', 'Good morning', 'Good afternoon', 'Good evening'],
		correctAnswer: 1,
		explanation: '"Good morning" is the English equivalent of "Selamat pagi".',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'en-007',
		type: 'multiple-choice',
		question: 'What does "How are you?" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"How are you?" means "Apa kabar?" in Indonesian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'en-008',
		type: 'multiple-choice',
		question: 'How do you say "Sampai jumpa" in English?',
		options: ['See you later', 'Hello', 'Thank you', 'Excuse me'],
		correctAnswer: 0,
		explanation: '"See you later" is the English translation of "Sampai jumpa".',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness
	{
		id: 'en-002',
		type: 'multiple-choice',
		question: 'What does "Thank you" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"Thank you" means "Terima kasih" in Indonesian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'en-009',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in English?',
		options: ['Thank you', 'Please', 'Sorry', 'Welcome'],
		correctAnswer: 2,
		explanation: '"Sorry" is the English translation of "Maaf".',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'en-010',
		type: 'multiple-choice',
		question: 'What does "Please" mean in Indonesian?',
		options: ['Terima kasih', 'Maaf', 'Tolong', 'Permisi'],
		correctAnswer: 2,
		explanation: '"Please" means "Tolong" in Indonesian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Objects
	{
		id: 'en-003',
		type: 'multiple-choice',
		question: 'Which word means "Buku" in English?',
		options: ['Table', 'Chair', 'Book', 'Pen'],
		correctAnswer: 2,
		explanation: '"Book" is the English translation of "Buku".',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'en-011',
		type: 'multiple-choice',
		question: 'How do you say "Meja" in English?',
		options: ['Chair', 'Table', 'Window', 'Door'],
		correctAnswer: 1,
		explanation: '"Table" is the English word for "Meja".',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'en-012',
		type: 'multiple-choice',
		question: 'What does "Computer" mean in Indonesian?',
		options: ['Televisi', 'Komputer', 'Radio', 'Telepon'],
		correctAnswer: 1,
		explanation: '"Computer" means "Komputer" in Indonesian.',
		difficulty: 'beginner',
		category: 'objects'
	},
	// Preferences
	{
		id: 'en-004',
		type: 'multiple-choice',
		question: 'How do you say "Saya suka apel" in English?',
		options: ['I like oranges', 'I like apples', 'I like bananas', 'I like grapes'],
		correctAnswer: 1,
		explanation: '"I like apples" is the correct translation of "Saya suka apel".',
		difficulty: 'beginner',
		category: 'preferences'
	},
	{
		id: 'en-014',
		type: 'multiple-choice',
		question: 'What does "I don\'t like coffee" mean in Indonesian?',
		options: ['Saya suka kopi', 'Saya tidak suka kopi', 'Saya minum kopi', 'Saya beli kopi'],
		correctAnswer: 1,
		explanation: '"I don\'t like coffee" means "Saya tidak suka kopi" in Indonesian.',
		difficulty: 'beginner',
		category: 'preferences'
	},
	// Grammar
	{
		id: 'en-005',
		type: 'multiple-choice',
		question: 'What is the correct past tense of "go"?',
		options: ['goed', 'went', 'goes', 'going'],
		correctAnswer: 1,
		explanation: '"Went" is the irregular past tense form of "go".',
		difficulty: 'intermediate',
		category: 'grammar'
	},
	{
		id: 'en-016',
		type: 'multiple-choice',
		question: 'Choose the correct form: "She _____ a student."',
		options: ['am', 'is', 'are', 'be'],
		correctAnswer: 1,
		explanation: '"Is" is used with third person singular subjects like "she".',
		difficulty: 'intermediate',
		category: 'grammar'
	},
	// Colors
	{
		id: 'en-019',
		type: 'multiple-choice',
		question: 'How do you say "Merah" in English?',
		options: ['Blue', 'Green', 'Red', 'Yellow'],
		correctAnswer: 2,
		explanation: '"Red" is the English word for "Merah".',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'en-020',
		type: 'multiple-choice',
		question: 'What does "Purple" mean in Indonesian?',
		options: ['Hijau', 'Ungu', 'Kuning', 'Putih'],
		correctAnswer: 1,
		explanation: '"Purple" means "Ungu" in Indonesian.',
		difficulty: 'beginner',
		category: 'colors'
	}
];

// Export data
export { englishQuestions };