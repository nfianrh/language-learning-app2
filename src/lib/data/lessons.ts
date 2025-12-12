import type { Language, Lesson, Question } from '../types.js';

// English lessons for Indonesian speakers
const englishQuestions: Question[] = [
	// Greetings (6 questions)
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
	{
		id: 'en-021',
		type: 'multiple-choice',
		question: 'How do you say "Selamat siang" in English?',
		options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'],
		correctAnswer: 1,
		explanation: '"Good afternoon" is the English equivalent of "Selamat siang".',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'en-022',
		type: 'multiple-choice',
		question: 'What does "Nice to meet you" mean in Indonesian?',
		options: ['Senang bertemu denganmu', 'Senang berkenalan denganmu', 'Senang melihatmu', 'Senang mendengarmu'],
		correctAnswer: 0,
		explanation: '"Nice to meet you" means "Senang bertemu denganmu" in Indonesian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness (4 questions)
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
	{
		id: 'en-023',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in English?',
		options: ['You\'re welcome', 'Thank you', 'Please', 'Excuse me'],
		correctAnswer: 0,
		explanation: '"You\'re welcome" is the English translation of "Terima kasih kembali".',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Objects (5 questions)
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
	{
		id: 'en-013',
		type: 'multiple-choice',
		question: 'How do you say "Rumah" in English?',
		options: ['Car', 'House', 'School', 'Hospital'],
		correctAnswer: 1,
		explanation: '"House" is the English translation of "Rumah".',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'en-024',
		type: 'multiple-choice',
		question: 'What does "Window" mean in Indonesian?',
		options: ['Pintu', 'Jendela', 'Atap', 'Dinding'],
		correctAnswer: 1,
		explanation: '"Window" means "Jendela" in Indonesian.',
		difficulty: 'beginner',
		category: 'objects'
	},
	// Preferences (4 questions)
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
	{
		id: 'en-015',
		type: 'multiple-choice',
		question: 'How do you say "Makanan favorit saya" in English?',
		options: ['My favorite drink', 'My favorite food', 'My favorite color', 'My favorite book'],
		correctAnswer: 1,
		explanation: '"My favorite food" is the English translation of "Makanan favorit saya".',
		difficulty: 'beginner',
		category: 'preferences'
	},
	{
		id: 'en-025',
		type: 'multiple-choice',
		question: 'What does "I love pizza" mean in Indonesian?',
		options: ['Saya suka pizza', 'Saya cinta pizza', 'Saya makan pizza', 'Saya beli pizza'],
		correctAnswer: 1,
		explanation: '"I love pizza" means "Saya cinta pizza" in Indonesian.',
		difficulty: 'beginner',
		category: 'preferences'
	},
	// Grammar (5 questions)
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
	{
		id: 'en-017',
		type: 'multiple-choice',
		question: 'What is the plural form of "child"?',
		options: ['childs', 'children', 'childes', 'child'],
		correctAnswer: 1,
		explanation: '"Children" is the irregular plural form of "child".',
		difficulty: 'intermediate',
		category: 'grammar'
	},
	{
		id: 'en-018',
		type: 'multiple-choice',
		question: 'Choose the correct article: "___ apple is red."',
		options: ['A', 'An', 'The', 'Some'],
		correctAnswer: 1,
		explanation: '"An" is used before words that start with a vowel sound.',
		difficulty: 'intermediate',
		category: 'grammar'
	},
	{
		id: 'en-026',
		type: 'multiple-choice',
		question: 'Which sentence is correct?',
		options: ['She go to school', 'She goes to school', 'She going to school', 'She gone to school'],
		correctAnswer: 1,
		explanation: 'For third person singular subjects, we add "-s" or "-es" to the verb in present tense.',
		difficulty: 'intermediate',
		category: 'grammar'
	},
	// Colors (4 questions)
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
	},
	{
		id: 'en-027',
		type: 'multiple-choice',
		question: 'How do you say "Hijau" in English?',
		options: ['Blue', 'Green', 'Red', 'Yellow'],
		correctAnswer: 1,
		explanation: '"Green" is the English word for "Hijau".',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'en-028',
		type: 'multiple-choice',
		question: 'What does "Orange" mean in Indonesian?',
		options: ['Merah', 'Kuning', 'Jingga', 'Coklat'],
		correctAnswer: 2,
		explanation: '"Orange" means "Jingga" in Indonesian.',
		difficulty: 'beginner',
		category: 'colors'
	}
];

const spanishQuestions: Question[] = [
	// Greetings (5 questions)
	{
		id: 'es-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in Spanish?',
		options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
		correctAnswer: 0,
		explanation: '"Hola" is the common greeting in Spanish.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'es-005',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in Spanish?',
		options: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hasta luego'],
		correctAnswer: 1,
		explanation: '"Buenos días" means "Good morning" in Spanish.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'es-006',
		type: 'multiple-choice',
		question: 'What does "¿Cómo estás?" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"¿Cómo estás?" means "How are you?" in Spanish.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'es-021',
		type: 'multiple-choice',
		question: 'How do you say "Selamat malam" in Spanish?',
		options: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hasta luego'],
		correctAnswer: 0,
		explanation: '"Buenas noches" means "Good night" in Spanish.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness (4 questions)
	{
		id: 'es-002',
		type: 'multiple-choice',
		question: 'What does "Gracias" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"Gracias" means "Terima kasih" in Indonesian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'es-007',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in Spanish?',
		options: ['Gracias', 'Por favor', 'Lo siento', 'De nada'],
		correctAnswer: 2,
		explanation: '"Lo siento" means "Sorry" in Spanish.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'es-008',
		type: 'multiple-choice',
		question: 'What does "Por favor" mean in Indonesian?',
		options: ['Terima kasih', 'Maaf', 'Tolong', 'Permisi'],
		correctAnswer: 2,
		explanation: '"Por favor" means "Please" or "Tolong" in Spanish.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'es-022',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in Spanish?',
		options: ['De nada', 'Por favor', 'Lo siento', 'Con permiso'],
		correctAnswer: 0,
		explanation: '"De nada" means "You\'re welcome" or "Terima kasih kembali" in Spanish.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Animals (4 questions)
	{
		id: 'es-003',
		type: 'multiple-choice',
		question: 'Which word means "Kucing" in Spanish?',
		options: ['Perro', 'Gato', 'Pájaro', 'Pez'],
		correctAnswer: 1,
		explanation: '"Gato" means cat ("Kucing") in Spanish.',
		difficulty: 'beginner',
		category: 'animals'
	},
	{
		id: 'es-009',
		type: 'multiple-choice',
		question: 'How do you say "Anjing" in Spanish?',
		options: ['Gato', 'Perro', 'Ratón', 'Caballo'],
		correctAnswer: 1,
		explanation: '"Perro" means dog ("Anjing") in Spanish.',
		difficulty: 'beginner',
		category: 'animals'
	},
	{
		id: 'es-010',
		type: 'multiple-choice',
		question: 'What does "Pájaro" mean in Indonesian?',
		options: ['Ikan', 'Burung', 'Kuda', 'Tikus'],
		correctAnswer: 1,
		explanation: '"Pájaro" means bird ("Burung") in Spanish.',
		difficulty: 'beginner',
		category: 'animals'
	},
	{
		id: 'es-023',
		type: 'multiple-choice',
		question: 'How do you say "Ikan" in Spanish?',
		options: ['Perro', 'Gato', 'Pez', 'Caballo'],
		correctAnswer: 2,
		explanation: '"Pez" means fish ("Ikan") in Spanish.',
		difficulty: 'beginner',
		category: 'animals'
	},
	// Personal Information (3 questions)
	{
		id: 'es-004',
		type: 'multiple-choice',
		question: 'How do you say "Saya dari Indonesia" in Spanish?',
		options: ['Soy de España', 'Soy de Indonesia', 'Soy de México', 'Soy de Argentina'],
		correctAnswer: 1,
		explanation: '"Soy de Indonesia" means "I am from Indonesia" in Spanish.',
		difficulty: 'intermediate',
		category: 'personal-info'
	},
	{
		id: 'es-011',
		type: 'multiple-choice',
		question: 'What does "Me llamo" mean in Indonesian?',
		options: ['Saya tinggal', 'Nama saya', 'Umur saya', 'Saya bekerja'],
		correctAnswer: 1,
		explanation: '"Me llamo" means "My name is" in Spanish.',
		difficulty: 'intermediate',
		category: 'personal-info'
	},
	{
		id: 'es-024',
		type: 'multiple-choice',
		question: 'How do you say "Berapa umur Anda?" in Spanish?',
		options: ['¿Cómo estás?', '¿Cuántos años tienes?', '¿De dónde eres?', '¿Cómo te llamas?'],
		correctAnswer: 1,
		explanation: '"¿Cuántos años tienes?" means "How old are you?" or "Berapa umur Anda?" in Spanish.',
		difficulty: 'intermediate',
		category: 'personal-info'
	},
	// Food (4 questions)
	{
		id: 'es-012',
		type: 'multiple-choice',
		question: 'How do you say "Air" in Spanish?',
		options: ['Pan', 'Leche', 'Agua', 'Vino'],
		correctAnswer: 2,
		explanation: '"Agua" means water ("Air") in Spanish.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'es-013',
		type: 'multiple-choice',
		question: 'What does "Comida" mean in Indonesian?',
		options: ['Minuman', 'Makanan', 'Buah', 'Sayuran'],
		correctAnswer: 1,
		explanation: '"Comida" means food ("Makanan") in Spanish.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'es-025',
		type: 'multiple-choice',
		question: 'How do you say "Roti" in Spanish?',
		options: ['Pan', 'Leche', 'Agua', 'Vino'],
		correctAnswer: 0,
		explanation: '"Pan" means bread ("Roti") in Spanish.',
		difficulty: 'beginner',
		category: 'food'
	},
	// Numbers (4 questions)
	{
		id: 'es-014',
		type: 'multiple-choice',
		question: 'How do you say "Lima" in Spanish?',
		options: ['Cuatro', 'Cinco', 'Seis', 'Siete'],
		correctAnswer: 1,
		explanation: '"Cinco" means five ("Lima") in Spanish.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'es-015',
		type: 'multiple-choice',
		question: 'What does "Diez" mean in Indonesian?',
		options: ['Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'],
		correctAnswer: 2,
		explanation: '"Diez" means ten ("Sepuluh") in Spanish.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'es-026',
		type: 'multiple-choice',
		question: 'How do you say "Dua" in Spanish?',
		options: ['Uno', 'Dos', 'Tres', 'Cuatro'],
		correctAnswer: 1,
		explanation: '"Dos" means two ("Dua") in Spanish.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'es-027',
		type: 'multiple-choice',
		question: 'What does "Ocho" mean in Indonesian?',
		options: ['Tujuh', 'Delapan', 'Sembilan', 'Sepuluh'],
		correctAnswer: 1,
		explanation: '"Ocho" means eight ("Delapan") in Spanish.',
		difficulty: 'beginner',
		category: 'numbers'
	}
];

const germanQuestions: Question[] = [
	// Greetings (6 questions)
	{
		id: 'de-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in German?',
		options: ['Hallo', 'Auf Wiedersehen', 'Danke', 'Bitte'],
		correctAnswer: 0,
		explanation: '"Hallo" is the common greeting in German.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'de-002',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in German?',
		options: ['Gute Nacht', 'Guten Morgen', 'Guten Tag', 'Guten Abend'],
		correctAnswer: 1,
		explanation: '"Guten Morgen" means "Good morning" in German.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'de-003',
		type: 'multiple-choice',
		question: 'What does "Wie geht es dir?" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"Wie geht es dir?" means "How are you?" in German.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'de-010',
		type: 'multiple-choice',
		question: 'How do you say "Sampai jumpa" in German?',
		options: ['Hallo', 'Auf Wiedersehen', 'Guten Tag', 'Bis bald'],
		correctAnswer: 1,
		explanation: '"Auf Wiedersehen" means "Goodbye" in German.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'de-021',
		type: 'multiple-choice',
		question: 'How do you say "Selamat malam" in German?',
		options: ['Gute Nacht', 'Guten Morgen', 'Guten Tag', 'Guten Abend'],
		correctAnswer: 0,
		explanation: '"Gute Nacht" means "Good night" in German.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness (5 questions)
	{
		id: 'de-004',
		type: 'multiple-choice',
		question: 'What does "Danke" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"Danke" means "Thank you" in German.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'de-005',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in German?',
		options: ['Danke', 'Bitte', 'Entschuldigung', 'Gern geschehen'],
		correctAnswer: 2,
		explanation: '"Entschuldigung" means "Sorry/Excuse me" in German.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'de-011',
		type: 'multiple-choice',
		question: 'What does "Bitte" mean in Indonesian?',
		options: ['Terima kasih', 'Maaf', 'Tolong', 'Permisi'],
		correctAnswer: 2,
		explanation: '"Bitte" means "Please" in German.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'de-022',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in German?',
		options: ['Gern geschehen', 'Danke', 'Bitte', 'Entschuldigung'],
		correctAnswer: 0,
		explanation: '"Gern geschehen" means "You\'re welcome" or "Terima kasih kembali" in German.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Objects (5 questions)
	{
		id: 'de-006',
		type: 'multiple-choice',
		question: 'Which word means "Buku" in German?',
		options: ['Tisch', 'Stuhl', 'Buch', 'Stift'],
		correctAnswer: 2,
		explanation: '"Buch" means book in German.',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'de-007',
		type: 'multiple-choice',
		question: 'How do you say "Rumah" in German?',
		options: ['Auto', 'Haus', 'Schule', 'Krankenhaus'],
		correctAnswer: 1,
		explanation: '"Haus" means house in German.',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'de-012',
		type: 'multiple-choice',
		question: 'What does "Auto" mean in Indonesian?',
		options: ['Rumah', 'Mobil', 'Sekolah', 'Meja'],
		correctAnswer: 1,
		explanation: '"Auto" means car ("Mobil") in German.',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'de-023',
		type: 'multiple-choice',
		question: 'How do you say "Meja" in German?',
		options: ['Tisch', 'Stuhl', 'Bett', 'Schrank'],
		correctAnswer: 0,
		explanation: '"Tisch" means table ("Meja") in German.',
		difficulty: 'beginner',
		category: 'objects'
	},
	// Colors (5 questions)
	{
		id: 'de-008',
		type: 'multiple-choice',
		question: 'How do you say "Merah" in German?',
		options: ['Blau', 'Grün', 'Rot', 'Gelb'],
		correctAnswer: 2,
		explanation: '"Rot" means red in German.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'de-013',
		type: 'multiple-choice',
		question: 'What does "Blau" mean in Indonesian?',
		options: ['Merah', 'Biru', 'Hijau', 'Kuning'],
		correctAnswer: 1,
		explanation: '"Blau" means blue ("Biru") in German.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'de-024',
		type: 'multiple-choice',
		question: 'How do you say "Hijau" in German?',
		options: ['Blau', 'Grün', 'Rot', 'Gelb'],
		correctAnswer: 1,
		explanation: '"Grün" means green ("Hijau") in German.',
		difficulty: 'beginner',
		category: 'colors'
	},
	// Numbers (5 questions)
	{
		id: 'de-009',
		type: 'multiple-choice',
		question: 'How do you say "Lima" in German?',
		options: ['Vier', 'Fünf', 'Sechs', 'Sieben'],
		correctAnswer: 1,
		explanation: '"Fünf" means five in German.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'de-014',
		type: 'multiple-choice',
		question: 'What does "Zehn" mean in Indonesian?',
		options: ['Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'],
		correctAnswer: 2,
		explanation: '"Zehn" means ten ("Sepuluh") in German.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'de-025',
		type: 'multiple-choice',
		question: 'How do you say "Tiga" in German?',
		options: ['Zwei', 'Drei', 'Vier', 'Fünf'],
		correctAnswer: 1,
		explanation: '"Drei" means three ("Tiga") in German.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	// Family (3 questions)
	{
		id: 'de-015',
		type: 'multiple-choice',
		question: 'How do you say "Keluarga" in German?',
		options: ['Freund', 'Familie', 'Vater', 'Mutter'],
		correctAnswer: 1,
		explanation: '"Familie" means family ("Keluarga") in German.',
		difficulty: 'beginner',
		category: 'family'
	},
	{
		id: 'de-026',
		type: 'multiple-choice',
		question: 'How do you say "Ayah" in German?',
		options: ['Mutter', 'Vater', 'Bruder', 'Schwester'],
		correctAnswer: 1,
		explanation: '"Vater" means father ("Ayah") in German.',
		difficulty: 'beginner',
		category: 'family'
	},
	{
		id: 'de-027',
		type: 'multiple-choice',
		question: 'What does "Schwester" mean in Indonesian?',
		options: ['Ayah', 'Ibu', 'Kakak', 'Adik perempuan'],
		correctAnswer: 3,
		explanation: '"Schwester" means sister ("Adik perempuan") in German.',
		difficulty: 'beginner',
		category: 'family'
	}
];

const italianQuestions: Question[] = [
	// Greetings (5 questions)
	{
		id: 'it-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in Italian?',
		options: ['Ciao', 'Arrivederci', 'Grazie', 'Prego'],
		correctAnswer: 0,
		explanation: '"Ciao" is the common greeting in Italian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'it-002',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in Italian?',
		options: ['Buona notte', 'Buongiorno', 'Buon pomeriggio', 'Buona sera'],
		correctAnswer: 1,
		explanation: '"Buongiorno" means "Good morning" in Italian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'it-008',
		type: 'multiple-choice',
		question: 'What does "Come stai?" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"Come stai?" means "How are you?" in Italian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'it-021',
		type: 'multiple-choice',
		question: 'How do you say "Selamat malam" in Italian?',
		options: ['Buona notte', 'Buongiorno', 'Buon pomeriggio', 'Buona sera'],
		correctAnswer: 0,
		explanation: '"Buona notte" means "Good night" in Italian.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness (4 questions)
	{
		id: 'it-003',
		type: 'multiple-choice',
		question: 'What does "Grazie" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"Grazie" means "Thank you" in Italian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'it-004',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in Italian?',
		options: ['Grazie', 'Prego', 'Scusi', 'Piacere'],
		correctAnswer: 2,
		explanation: '"Scusi" means "Sorry/Excuse me" in Italian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'it-009',
		type: 'multiple-choice',
		question: 'What does "Prego" mean in Indonesian?',
		options: ['Terima kasih', 'Maaf', 'Silakan/Tolong', 'Permisi'],
		correctAnswer: 2,
		explanation: '"Prego" means "Please/You\'re welcome" in Italian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'it-022',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in Italian?',
		options: ['Prego', 'Grazie', 'Scusi', 'Piacere'],
		correctAnswer: 0,
		explanation: '"Prego" means "You\'re welcome" or "Terima kasih kembali" in Italian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Food (5 questions)
	{
		id: 'it-005',
		type: 'multiple-choice',
		question: 'How do you say "Air" in Italian?',
		options: ['Pane', 'Latte', 'Acqua', 'Vino'],
		correctAnswer: 2,
		explanation: '"Acqua" means water in Italian.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'it-006',
		type: 'multiple-choice',
		question: 'What does "Pizza" mean in Indonesian?',
		options: ['Roti', 'Pizza', 'Pasta', 'Nasi'],
		correctAnswer: 1,
		explanation: '"Pizza" is the same word in both Italian and Indonesian.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'it-010',
		type: 'multiple-choice',
		question: 'How do you say "Kopi" in Italian?',
		options: ['Tè', 'Caffè', 'Succo', 'Latte'],
		correctAnswer: 1,
		explanation: '"Caffè" means coffee ("Kopi") in Italian.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'it-011',
		type: 'multiple-choice',
		question: 'What does "Pane" mean in Indonesian?',
		options: ['Air', 'Susu', 'Roti', 'Daging'],
		correctAnswer: 2,
		explanation: '"Pane" means bread ("Roti") in Italian.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'it-023',
		type: 'multiple-choice',
		question: 'How do you say "Susu" in Italian?',
		options: ['Tè', 'Caffè', 'Succo', 'Latte'],
		correctAnswer: 3,
		explanation: '"Latte" means milk ("Susu") in Italian.',
		difficulty: 'beginner',
		category: 'food'
	},
	// Objects (4 questions)
	{
		id: 'it-007',
		type: 'multiple-choice',
		question: 'How do you say "Mobil" in Italian?',
		options: ['Casa', 'Macchina', 'Scuola', 'Libro'],
		correctAnswer: 1,
		explanation: '"Macchina" means car in Italian.',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'it-012',
		type: 'multiple-choice',
		question: 'What does "Casa" mean in Indonesian?',
		options: ['Mobil', 'Rumah', 'Sekolah', 'Buku'],
		correctAnswer: 1,
		explanation: '"Casa" means house ("Rumah") in Italian.',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'it-024',
		type: 'multiple-choice',
		question: 'How do you say "Meja" in Italian?',
		options: ['Tavolo', 'Sedia', 'Letto', 'Armadio'],
		correctAnswer: 0,
		explanation: '"Tavolo" means table ("Meja") in Italian.',
		difficulty: 'beginner',
		category: 'objects'
	},
	// Colors (3 questions)
	{
		id: 'it-013',
		type: 'multiple-choice',
		question: 'How do you say "Merah" in Italian?',
		options: ['Blu', 'Verde', 'Rosso', 'Giallo'],
		correctAnswer: 2,
		explanation: '"Rosso" means red ("Merah") in Italian.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'it-025',
		type: 'multiple-choice',
		question: 'How do you say "Biru" in Italian?',
		options: ['Blu', 'Verde', 'Rosso', 'Giallo'],
		correctAnswer: 0,
		explanation: '"Blu" means blue ("Biru") in Italian.',
		difficulty: 'beginner',
		category: 'colors'
	},
	// Numbers (4 questions)
	{
		id: 'it-014',
		type: 'multiple-choice',
		question: 'How do you say "Tiga" in Italian?',
		options: ['Due', 'Tre', 'Quattro', 'Cinque'],
		correctAnswer: 1,
		explanation: '"Tre" means three ("Tiga") in Italian.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'it-026',
		type: 'multiple-choice',
		question: 'How do you say "Lima" in Italian?',
		options: ['Quattro', 'Cinque', 'Sei', 'Sette'],
		correctAnswer: 1,
		explanation: '"Cinque" means five ("Lima") in Italian.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'it-027',
		type: 'multiple-choice',
		question: 'What does "Sette" mean in Indonesian?',
		options: ['Empat', 'Lima', 'Enam', 'Tujuh'],
		correctAnswer: 3,
		explanation: '"Sette" means seven ("Tujuh") in Italian.',
		difficulty: 'beginner',
		category: 'numbers'
	}
];

const japaneseQuestions: Question[] = [
	// Greetings (6 questions)
	{
		id: 'ja-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in Japanese?',
		options: ['こんにちは (Konnichiwa)', 'さようなら (Sayounara)', 'ありがとう (Arigatou)', 'すみません (Sumimasen)'],
		correctAnswer: 0,
		explanation: '"こんにちは (Konnichiwa)" is the common greeting in Japanese.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ja-002',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in Japanese?',
		options: ['こんばんは (Konbanwa)', 'おはよう (Ohayou)', 'こんにちは (Konnichiwa)', 'おやすみ (Oyasumi)'],
		correctAnswer: 1,
		explanation: '"おはよう (Ohayou)" means "Good morning" in Japanese.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ja-007',
		type: 'multiple-choice',
		question: 'What does "元気ですか？ (Genki desu ka?)" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"元気ですか？ (Genki desu ka?)" means "How are you?" in Japanese.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ja-008',
		type: 'multiple-choice',
		question: 'How do you say "Sampai jumpa" in Japanese?',
		options: ['こんにちは (Konnichiwa)', 'さようなら (Sayounara)', 'おはよう (Ohayou)', 'ありがとう (Arigatou)'],
		correctAnswer: 1,
		explanation: '"さようなら (Sayounara)" means "Goodbye" in Japanese.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ja-021',
		type: 'multiple-choice',
		question: 'How do you say "Selamat malam" in Japanese?',
		options: ['こんばんは (Konbanwa)', 'おはよう (Ohayou)', 'こんにちは (Konnichiwa)', 'おやすみ (Oyasumi)'],
		correctAnswer: 0,
		explanation: '"こんばんは (Konbanwa)" means "Good evening" in Japanese.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness (5 questions)
	{
		id: 'ja-003',
		type: 'multiple-choice',
		question: 'What does "ありがとう (Arigatou)" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"ありがとう (Arigatou)" means "Thank you" in Japanese.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'ja-004',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in Japanese?',
		options: ['ありがとう (Arigatou)', 'どういたしまして (Douitashimashite)', 'すみません (Sumimasen)', 'はじめまして (Hajimemashite)'],
		correctAnswer: 2,
		explanation: '"すみません (Sumimasen)" means "Sorry/Excuse me" in Japanese.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'ja-009',
		type: 'multiple-choice',
		question: 'What does "どうぞよろしく (Douzo yoroshiku)" mean in Indonesian?',
		options: ['Terima kasih', 'Maaf', 'Mohon bantuannya', 'Sampai jumpa'],
		correctAnswer: 2,
		explanation: '"どうぞよろしく (Douzo yoroshiku)" means "Please take care of me" or "Mohon bantuannya".',
		difficulty: 'intermediate',
		category: 'politeness'
	},
	{
		id: 'ja-022',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in Japanese?',
		options: ['ありがとう (Arigatou)', 'どういたしまして (Douitashimashite)', 'すみません (Sumimasen)', 'はじめまして (Hajimemashite)'],
		correctAnswer: 1,
		explanation: '"どういたしまして (Douitashimashite)" means "You\'re welcome" or "Terima kasih kembali" in Japanese.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Food (5 questions)
	{
		id: 'ja-005',
		type: 'multiple-choice',
		question: 'How do you say "Nasi" in Japanese?',
		options: ['パン (Pan)', 'ご飯 (Gohan)', 'みず (Mizu)', '肉 (Niku)'],
		correctAnswer: 1,
		explanation: '"ご飯 (Gohan)" means rice in Japanese.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ja-010',
		type: 'multiple-choice',
		question: 'What does "水 (Mizu)" mean in Indonesian?',
		options: ['Roti', 'Nasi', 'Air', 'Daging'],
		correctAnswer: 2,
		explanation: '"水 (Mizu)" means water ("Air") in Japanese.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ja-011',
		type: 'multiple-choice',
		question: 'How do you say "Ikan" in Japanese?',
		options: ['肉 (Niku)', '魚 (Sakana)', '野菜 (Yasai)', '果物 (Kudamono)'],
		correctAnswer: 1,
		explanation: '"魚 (Sakana)" means fish ("Ikan") in Japanese.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ja-023',
		type: 'multiple-choice',
		question: 'How do you say "Daging" in Japanese?',
		options: ['肉 (Niku)', '魚 (Sakana)', '野菜 (Yasai)', '果物 (Kudamono)'],
		correctAnswer: 0,
		explanation: '"肉 (Niku)" means meat ("Daging") in Japanese.',
		difficulty: 'beginner',
		category: 'food'
	},
	// Numbers (5 questions)
	{
		id: 'ja-006',
		type: 'multiple-choice',
		question: 'How do you say "Satu" in Japanese?',
		options: ['二 (Ni)', '一 (Ichi)', '三 (San)', '四 (Yon)'],
		correctAnswer: 1,
		explanation: '"一 (Ichi)" means one in Japanese.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'ja-012',
		type: 'multiple-choice',
		question: 'What does "十 (Juu)" mean in Indonesian?',
		options: ['Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'],
		correctAnswer: 2,
		explanation: '"十 (Juu)" means ten ("Sepuluh") in Japanese.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'ja-024',
		type: 'multiple-choice',
		question: 'How do you say "Tiga" in Japanese?',
		options: ['二 (Ni)', '三 (San)', '四 (Yon)', '五 (Go)'],
		correctAnswer: 1,
		explanation: '"三 (San)" means three ("Tiga") in Japanese.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	// Colors (4 questions)
	{
		id: 'ja-013',
		type: 'multiple-choice',
		question: 'How do you say "Merah" in Japanese?',
		options: ['青 (Ao)', '緑 (Midori)', '赤 (Aka)', '黄色 (Kiiro)'],
		correctAnswer: 2,
		explanation: '"赤 (Aka)" means red ("Merah") in Japanese.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'ja-025',
		type: 'multiple-choice',
		question: 'How do you say "Biru" in Japanese?',
		options: ['青 (Ao)', '緑 (Midori)', '赤 (Aka)', '黄色 (Kiiro)'],
		correctAnswer: 0,
		explanation: '"青 (Ao)" means blue ("Biru") in Japanese.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'ja-026',
		type: 'multiple-choice',
		question: 'What does "緑 (Midori)" mean in Indonesian?',
		options: ['Merah', 'Biru', 'Hijau', 'Kuning'],
		correctAnswer: 2,
		explanation: '"緑 (Midori)" means green ("Hijau") in Japanese.',
		difficulty: 'beginner',
		category: 'colors'
	}
];

const koreanQuestions: Question[] = [
	// Greetings
	{
		id: 'ko-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in Korean?',
		options: ['안녕하세요 (Annyeonghaseyo)', '안녕히 가세요 (Annyeonghi gaseyo)', '감사합니다 (Gamsahamnida)', '죄송합니다 (Joesonghamnida)'],
		correctAnswer: 0,
		explanation: '"안녕하세요 (Annyeonghaseyo)" is the common greeting in Korean.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ko-002',
		type: 'multiple-choice',
		question: 'What does "감사합니다 (Gamsahamnida)" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"감사합니다 (Gamsahamnida)" means "Thank you" in Korean.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'ko-003',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in Korean?',
		options: ['감사합니다 (Gamsahamnida)', '천만에요 (Cheonmaneyo)', '죄송합니다 (Joesonghamnida)', '처음 뵙겠습니다 (Cheoeum boepgetseumnida)'],
		correctAnswer: 2,
		explanation: '"죄송합니다 (Joesonghamnida)" means "Sorry" in Korean.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Food
	{
		id: 'ko-004',
		type: 'multiple-choice',
		question: 'How do you say "Nasi" in Korean?',
		options: ['빵 (Ppang)', '밥 (Bap)', '물 (Mul)', '고기 (Gogi)'],
		correctAnswer: 1,
		explanation: '"밥 (Bap)" means rice in Korean.',
		difficulty: 'beginner',
		category: 'food'
	},
	// Numbers
	{
		id: 'ko-005',
		type: 'multiple-choice',
		question: 'How do you say "Satu" in Korean?',
		options: ['둘 (Dul)', '하나 (Hana)', '셋 (Set)', '넷 (Net)'],
		correctAnswer: 1,
		explanation: '"하나 (Hana)" means one in Korean.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	// Additional questions
	{
		id: 'ko-006',
		type: 'multiple-choice',
		question: 'What does "물 (Mul)" mean in Indonesian?',
		options: ['Roti', 'Nasi', 'Air', 'Daging'],
		correctAnswer: 2,
		explanation: '"물 (Mul)" means water ("Air") in Korean.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ko-007',
		type: 'multiple-choice',
		question: 'How do you say "Merah" in Korean?',
		options: ['파랑 (Parang)', '초록 (Chorok)', '빨간 (Ppalgan)', '노랑 (Norang)'],
		correctAnswer: 2,
		explanation: '"빨간 (Ppalgan)" means red ("Merah") in Korean.',
		difficulty: 'beginner',
		category: 'colors'
	},
	// More greetings
	{
		id: 'ko-008',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in Korean?',
		options: ['좋은 아침 (Joeun achim)', '좋은 밤 (Joeun bam)', '안녕하세요 (Annyeonghaseyo)', '안녕히 주무세요 (Annyeonghi jumuseyo)'],
		correctAnswer: 0,
		explanation: '"좋은 아침 (Joeun achim)" means "Good morning" in Korean.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ko-009',
		type: 'multiple-choice',
		question: 'What does "어떻게 지내세요? (Eotteoke jinaeseyo?)" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"어떻게 지내세요? (Eotteoke jinaeseyo?)" means "How are you?" in Korean.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ko-010',
		type: 'multiple-choice',
		question: 'How do you say "Sampai jumpa" in Korean?',
		options: ['안녕하세요 (Annyeonghaseyo)', '안녕히 가세요 (Annyeonghi gaseyo)', '감사합니다 (Gamsahamnida)', '죄송합니다 (Joesonghamnida)'],
		correctAnswer: 1,
		explanation: '"안녕히 가세요 (Annyeonghi gaseyo)" means "Goodbye" in Korean.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'ko-025',
		type: 'multiple-choice',
		question: 'How do you say "Selamat siang" in Korean?',
		options: ['좋은 아침 (Joeun achim)', '좋은 낮 (Joeun nat)', '안녕하세요 (Annyeonghaseyo)', '안녕히 주무세요 (Annyeonghi jumuseyo)'],
		correctAnswer: 1,
		explanation: '"좋은 낮 (Joeun nat)" means "Good afternoon" in Korean.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// More politeness
	{
		id: 'ko-011',
		type: 'multiple-choice',
		question: 'What does "천만에요 (Cheonmaneyo)" mean in Indonesian?',
		options: ['Terima kasih', 'Sama-sama', 'Maaf', 'Tolong'],
		correctAnswer: 1,
		explanation: '"천만에요 (Cheonmaneyo)" means "You\'re welcome" in Korean.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'ko-012',
		type: 'multiple-choice',
		question: 'How do you say "Permisi" in Korean?',
		options: ['감사합니다 (Gamsahamnida)', '실례합니다 (Sillyehamnida)', '죄송합니다 (Joesonghamnida)', '천만에요 (Cheonmaneyo)'],
		correctAnswer: 1,
		explanation: '"실례합니다 (Sillyehamnida)" means "Excuse me" in Korean.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'ko-026',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in Korean?',
		options: ['감사합니다 (Gamsahamnida)', '천만에요 (Cheonmaneyo)', '죄송합니다 (Joesonghamnida)', '실례합니다 (Sillyehamnida)'],
		correctAnswer: 1,
		explanation: '"천만에요 (Cheonmaneyo)" means "You\'re welcome" or "Terima kasih kembali" in Korean.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// More food
	{
		id: 'ko-013',
		type: 'multiple-choice',
		question: 'How do you say "Kimchi" in Korean?',
		options: ['김치 (Gimchi)', '라면 (Ramyeon)', '비빔밥 (Bibimbap)', '불고기 (Bulgogi)'],
		correctAnswer: 0,
		explanation: '"김치 (Gimchi)" is the Korean word for kimchi.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ko-014',
		type: 'multiple-choice',
		question: 'What does "빵 (Ppang)" mean in Indonesian?',
		options: ['Nasi', 'Roti', 'Air', 'Daging'],
		correctAnswer: 1,
		explanation: '"빵 (Ppang)" means bread ("Roti") in Korean.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ko-015',
		type: 'multiple-choice',
		question: 'How do you say "Daging" in Korean?',
		options: ['빵 (Ppang)', '밥 (Bap)', '물 (Mul)', '고기 (Gogi)'],
		correctAnswer: 3,
		explanation: '"고기 (Gogi)" means meat ("Daging") in Korean.',
		difficulty: 'beginner',
		category: 'food'
	},
	{
		id: 'ko-027',
		type: 'multiple-choice',
		question: 'How do you say "Susu" in Korean?',
		options: ['빵 (Ppang)', '밥 (Bap)', '우유 (Uyu)', '고기 (Gogi)'],
		correctAnswer: 2,
		explanation: '"우유 (Uyu)" means milk ("Susu") in Korean.',
		difficulty: 'beginner',
		category: 'food'
	},
	// More numbers
	{
		id: 'ko-016',
		type: 'multiple-choice',
		question: 'What does "열 (Yeol)" mean in Indonesian?',
		options: ['Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'],
		correctAnswer: 2,
		explanation: '"열 (Yeol)" means ten ("Sepuluh") in Korean.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'ko-017',
		type: 'multiple-choice',
		question: 'How do you say "Tiga" in Korean?',
		options: ['둘 (Dul)', '셋 (Set)', '넷 (Net)', '다섯 (Daseot)'],
		correctAnswer: 1,
		explanation: '"셋 (Set)" means three ("Tiga") in Korean.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'ko-018',
		type: 'multiple-choice',
		question: 'What does "다섯 (Daseot)" mean in Indonesian?',
		options: ['Empat', 'Lima', 'Enam', 'Tujuh'],
		correctAnswer: 1,
		explanation: '"다섯 (Daseot)" means five ("Lima") in Korean.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'ko-028',
		type: 'multiple-choice',
		question: 'How do you say "Enam" in Korean?',
		options: ['다섯 (Daseot)', '여섯 (Yeoseot)', '일곱 (Ilkop)', '여덟 (Yeodeol)'],
		correctAnswer: 1,
		explanation: '"여섯 (Yeoseot)" means six ("Enam") in Korean.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	// More colors
	{
		id: 'ko-019',
		type: 'multiple-choice',
		question: 'How do you say "Biru" in Korean?',
		options: ['파랑 (Parang)', '초록 (Chorok)', '빨간 (Ppalgan)', '노랑 (Norang)'],
		correctAnswer: 0,
		explanation: '"파랑 (Parang)" means blue ("Biru") in Korean.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'ko-020',
		type: 'multiple-choice',
		question: 'What does "초록 (Chorok)" mean in Indonesian?',
		options: ['Merah', 'Biru', 'Hijau', 'Kuning'],
		correctAnswer: 2,
		explanation: '"초록 (Chorok)" means green ("Hijau") in Korean.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'ko-021',
		type: 'multiple-choice',
		question: 'How do you say "Kuning" in Korean?',
		options: ['파랑 (Parang)', '초록 (Chorok)', '빨간 (Ppalgan)', '노랑 (Norang)'],
		correctAnswer: 3,
		explanation: '"노랑 (Norang)" means yellow ("Kuning") in Korean.',
		difficulty: 'beginner',
		category: 'colors'
	},
	{
		id: 'ko-029',
		type: 'multiple-choice',
		question: 'What does "보라 (Bora)" mean in Indonesian?',
		options: ['Merah', 'Biru', 'Ungu', 'Kuning'],
		correctAnswer: 2,
		explanation: '"보라 (Bora)" means purple ("Ungu") in Korean.',
		difficulty: 'beginner',
		category: 'colors'
	},
	// Family and Objects
	{
		id: 'ko-022',
		type: 'multiple-choice',
		question: 'How do you say "Keluarga" in Korean?',
		options: ['친구 (친구)', '가족 (Gajok)', '아버지 (Abeoji)', '어머니 (Eomeoni)'],
		correctAnswer: 1,
		explanation: '"가족 (Gajok)" means family ("Keluarga") in Korean.',
		difficulty: 'beginner',
		category: 'family'
	},
	{
		id: 'ko-023',
		type: 'multiple-choice',
		question: 'What does "아버지 (Abeoji)" mean in Indonesian?',
		options: ['Ibu', 'Ayah', 'Kakak', 'Adik'],
		correctAnswer: 1,
		explanation: '"아버지 (Abeoji)" means father ("Ayah") in Korean.',
		difficulty: 'beginner',
		category: 'family'
	},
	{
		id: 'ko-030',
		type: 'multiple-choice',
		question: 'How do you say "Ibu" in Korean?',
		options: ['아버지 (Abeoji)', '어머니 (Eomeoni)', '오빠 (Oppa)', '누나 (Nuna)'],
		correctAnswer: 1,
		explanation: '"어머니 (Eomeoni)" means mother ("Ibu") in Korean.',
		difficulty: 'beginner',
		category: 'family'
	},
	{
		id: 'ko-024',
		type: 'multiple-choice',
		question: 'How do you say "Rumah" in Korean?',
		options: ['집 (Jip)', '학교 (Hakgyo)', '역 (Yeok)', '병원 (Byeongwon)'],
		correctAnswer: 0,
		explanation: '"집 (Jip)" means house ("Rumah") in Korean.',
		difficulty: 'beginner',
		category: 'objects'
	},
	{
		id: 'ko-031',
		type: 'multiple-choice',
		question: 'How do you say "Meja" in Korean?',
		options: ['의자 (Uija)', '책상 (Chaeksang)', '침대 (Chimdae)', '문 (Mun)'],
		correctAnswer: 1,
		explanation: '"책상 (Chaeksang)" means table ("Meja") in Korean.',
		difficulty: 'beginner',
		category: 'objects'
	}
];

const frenchQuestions: Question[] = [
	// Greetings (5 questions)
	{
		id: 'fr-001',
		type: 'multiple-choice',
		question: 'How do you say "Halo" in French?',
		options: ['Bonjour', 'Au revoir', 'Merci', 'S\'il vous plaît'],
		correctAnswer: 0,
		explanation: '"Bonjour" is the common greeting in French.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'fr-004',
		type: 'multiple-choice',
		question: 'How do you say "Selamat malam" in French?',
		options: ['Bonjour', 'Bonsoir', 'Bonne nuit', 'Salut'],
		correctAnswer: 1,
		explanation: '"Bonsoir" means "Good evening" in French.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'fr-005',
		type: 'multiple-choice',
		question: 'What does "Comment allez-vous?" mean in Indonesian?',
		options: ['Siapa nama Anda?', 'Apa kabar?', 'Dari mana Anda?', 'Berapa umur Anda?'],
		correctAnswer: 1,
		explanation: '"Comment allez-vous?" means "How are you?" in French.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	{
		id: 'fr-021',
		type: 'multiple-choice',
		question: 'How do you say "Selamat pagi" in French?',
		options: ['Bonjour', 'Bonsoir', 'Bonne nuit', 'Salut'],
		correctAnswer: 0,
		explanation: '"Bonjour" means "Good morning" in French.',
		difficulty: 'beginner',
		category: 'greetings'
	},
	// Politeness (4 questions)
	{
		id: 'fr-002',
		type: 'multiple-choice',
		question: 'What does "Merci" mean in Indonesian?',
		options: ['Maaf', 'Terima kasih', 'Selamat pagi', 'Sampai jumpa'],
		correctAnswer: 1,
		explanation: '"Merci" means "Terima kasih" in Indonesian.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'fr-006',
		type: 'multiple-choice',
		question: 'How do you say "Maaf" in French?',
		options: ['Merci', 'S\'il vous plaît', 'Excusez-moi', 'De rien'],
		correctAnswer: 2,
		explanation: '"Excusez-moi" means "Excuse me" or "Maaf" in French.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	{
		id: 'fr-022',
		type: 'multiple-choice',
		question: 'How do you say "Terima kasih kembali" in French?',
		options: ['De rien', 'S\'il vous plaît', 'Excusez-moi', 'Merci'],
		correctAnswer: 0,
		explanation: '"De rien" means "You\'re welcome" or "Terima kasih kembali" in French.',
		difficulty: 'beginner',
		category: 'politeness'
	},
	// Food & Drinks (5 questions)
	{
		id: 'fr-003',
		type: 'multiple-choice',
		question: 'Which word means "Air" in French?',
		options: ['Pain', 'Lait', 'Eau', 'Vin'],
		correctAnswer: 2,
		explanation: '"Eau" means water ("Air") in French.',
		difficulty: 'beginner',
		category: 'food-drinks'
	},
	{
		id: 'fr-007',
		type: 'multiple-choice',
		question: 'What does "Pain" mean in Indonesian?',
		options: ['Air', 'Susu', 'Roti', 'Daging'],
		correctAnswer: 2,
		explanation: '"Pain" means bread ("Roti") in French.',
		difficulty: 'beginner',
		category: 'food-drinks'
	},
	{
		id: 'fr-008',
		type: 'multiple-choice',
		question: 'How do you say "Kopi" in French?',
		options: ['Thé', 'Café', 'Jus', 'Lait'],
		correctAnswer: 1,
		explanation: '"Café" means coffee ("Kopi") in French.',
		difficulty: 'beginner',
		category: 'food-drinks'
	},
	{
		id: 'fr-023',
		type: 'multiple-choice',
		question: 'How do you say "Susu" in French?',
		options: ['Thé', 'Café', 'Jus', 'Lait'],
		correctAnswer: 3,
		explanation: '"Lait" means milk ("Susu") in French.',
		difficulty: 'beginner',
		category: 'food-drinks'
	},
	// Numbers (4 questions)
	{
		id: 'fr-009',
		type: 'multiple-choice',
		question: 'How do you say "Tiga" in French?',
		options: ['Deux', 'Trois', 'Quatre', 'Cinq'],
		correctAnswer: 1,
		explanation: '"Trois" means three ("Tiga") in French.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'fr-010',
		type: 'multiple-choice',
		question: 'What does "Dix" mean in Indonesian?',
		options: ['Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'],
		correctAnswer: 2,
		explanation: '"Dix" means ten ("Sepuluh") in French.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'fr-024',
		type: 'multiple-choice',
		question: 'How do you say "Lima" in French?',
		options: ['Quatre', 'Cinq', 'Six', 'Sept'],
		correctAnswer: 1,
		explanation: '"Cinq" means five ("Lima") in French.',
		difficulty: 'beginner',
		category: 'numbers'
	},
	{
		id: 'fr-025',
		type: 'multiple-choice',
		question: 'What does "Sept" mean in Indonesian?',
		options: ['Empat', 'Lima', 'Enam', 'Tujuh'],
		correctAnswer: 3,
		explanation: '"Sept" means seven ("Tujuh") in French.',
		difficulty: 'beginner',
		category: 'numbers'
	}
];

const englishLessons: Lesson[] = [
	{
		id: 'en-lesson-1',
		title: 'Salam Dasar',
		description: 'Pelajari cara menyapa orang dalam bahasa Inggris',
		difficulty: 'beginner',
		category: 'greetings',
		questions: englishQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'en-lesson-2',
		title: 'Benda Sehari-hari',
		description: 'Pelajari nama-nama benda umum dalam bahasa Inggris',
		difficulty: 'beginner',
		category: 'objects',
		questions: englishQuestions.filter(q => q.category === 'objects')
	},
	{
		id: 'en-lesson-3',
		title: 'Mengekspresikan Preferensi',
		description: 'Pelajari cara mengungkapkan apa yang Anda suka dan tidak suka',
		difficulty: 'beginner',
		category: 'preferences',
		questions: englishQuestions.filter(q => q.category === 'preferences')
	},
	{
		id: 'en-lesson-4',
		title: 'Tata Bahasa Dasar',
		description: 'Pelajari aturan tata bahasa dasar bahasa Inggris',
		difficulty: 'intermediate',
		category: 'grammar',
		questions: englishQuestions.filter(q => q.category === 'grammar')
	},
	{
		id: 'en-lesson-5',
		title: 'Kesopanan',
		description: 'Pelajari kata-kata sopan dalam bahasa Inggris',
		difficulty: 'beginner',
		category: 'politeness',
		questions: englishQuestions.filter(q => q.category === 'politeness')
	},
	{
		id: 'en-lesson-6',
		title: 'Warna',
		description: 'Pelajari nama-nama warna dalam bahasa Inggris',
		difficulty: 'beginner',
		category: 'colors',
		questions: englishQuestions.filter(q => q.category === 'colors')
	}
];

const frenchLessons: Lesson[] = [
	{
		id: 'fr-lesson-1',
		title: 'Salam Dasar Prancis',
		description: 'Pelajari cara menyapa dalam bahasa Prancis',
		difficulty: 'beginner',
		category: 'greetings',
		questions: frenchQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'fr-lesson-2',
		title: 'Makanan dan Minuman',
		description: 'Pelajari nama-nama makanan dan minuman',
		difficulty: 'beginner',
		category: 'food-drinks',
		questions: frenchQuestions.filter(q => q.category === 'food-drinks')
	},
	{
		id: 'fr-lesson-3',
		title: 'Angka dan Kesopanan',
		description: 'Pelajari angka dan kata-kata sopan',
		difficulty: 'beginner',
		category: 'basics',
		questions: [...frenchQuestions.filter(q => q.category === 'numbers'), ...frenchQuestions.filter(q => q.category === 'politeness')]
	}
];

const spanishLessons: Lesson[] = [
	{
		id: 'es-lesson-1',
		title: 'Salam Dasar Spanyol',
		description: 'Pelajari cara menyapa dalam bahasa Spanyol',
		difficulty: 'beginner',
		category: 'greetings',
		questions: spanishQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'es-lesson-2',
		title: 'Kesopanan Spanyol',
		description: 'Pelajari kata-kata sopan dalam bahasa Spanyol',
		difficulty: 'beginner',
		category: 'politeness',
		questions: spanishQuestions.filter(q => q.category === 'politeness')
	},
	{
		id: 'es-lesson-3',
		title: 'Hewan dalam Spanyol',
		description: 'Pelajari nama-nama hewan dalam bahasa Spanyol',
		difficulty: 'beginner',
		category: 'animals',
		questions: spanishQuestions.filter(q => q.category === 'animals')
	},
	{
		id: 'es-lesson-4',
		title: 'Informasi Pribadi',
		description: 'Pelajari cara berbicara tentang diri sendiri',
		difficulty: 'intermediate',
		category: 'personal-info',
		questions: spanishQuestions.filter(q => q.category === 'personal-info')
	},
	{
		id: 'es-lesson-5',
		title: 'Makanan dan Angka',
		description: 'Pelajari makanan dan angka dalam bahasa Spanyol',
		difficulty: 'beginner',
		category: 'basics',
		questions: [...spanishQuestions.filter(q => q.category === 'food'), ...spanishQuestions.filter(q => q.category === 'numbers')]
	}
];

const germanLessons: Lesson[] = [
	{
		id: 'de-lesson-1',
		title: 'Salam Dasar Jerman',
		description: 'Pelajari cara menyapa dalam bahasa Jerman',
		difficulty: 'beginner',
		category: 'greetings',
		questions: germanQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'de-lesson-2',
		title: 'Kesopanan Jerman',
		description: 'Pelajari kata-kata sopan dalam bahasa Jerman',
		difficulty: 'beginner',
		category: 'politeness',
		questions: germanQuestions.filter(q => q.category === 'politeness')
	},
	{
		id: 'de-lesson-3',
		title: 'Benda dan Warna',
		description: 'Pelajari nama benda dan warna dalam bahasa Jerman',
		difficulty: 'beginner',
		category: 'basics',
		questions: [...germanQuestions.filter(q => q.category === 'objects'), ...germanQuestions.filter(q => q.category === 'colors')]
	},
	{
		id: 'de-lesson-4',
		title: 'Angka dan Keluarga',
		description: 'Pelajari angka dan keluarga dalam bahasa Jerman',
		difficulty: 'beginner',
		category: 'daily-life',
		questions: [...germanQuestions.filter(q => q.category === 'numbers'), ...germanQuestions.filter(q => q.category === 'family')]
	}
];

const italianLessons: Lesson[] = [
	{
		id: 'it-lesson-1',
		title: 'Salam Dasar Italia',
		description: 'Pelajari cara menyapa dalam bahasa Italia',
		difficulty: 'beginner',
		category: 'greetings',
		questions: italianQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'it-lesson-2',
		title: 'Kesopanan Italia',
		description: 'Pelajari kata-kata sopan dalam bahasa Italia',
		difficulty: 'beginner',
		category: 'politeness',
		questions: italianQuestions.filter(q => q.category === 'politeness')
	},
	{
		id: 'it-lesson-3',
		title: 'Makanan dan Benda',
		description: 'Pelajari makanan dan benda dalam bahasa Italia',
		difficulty: 'beginner',
		category: 'daily-life',
		questions: [...italianQuestions.filter(q => q.category === 'food'), ...italianQuestions.filter(q => q.category === 'objects')]
	},
	{
		id: 'it-lesson-4',
		title: 'Warna dan Angka',
		description: 'Pelajari warna dan angka dalam bahasa Italia',
		difficulty: 'beginner',
		category: 'basics',
		questions: [...italianQuestions.filter(q => q.category === 'colors'), ...italianQuestions.filter(q => q.category === 'numbers')]
	}
];

const japaneseLessons: Lesson[] = [
	{
		id: 'ja-lesson-1',
		title: 'Salam Dasar Jepang',
		description: 'Pelajari cara menyapa dalam bahasa Jepang',
		difficulty: 'beginner',
		category: 'greetings',
		questions: japaneseQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'ja-lesson-2',
		title: 'Kesopanan Jepang',
		description: 'Pelajari kata-kata sopan dalam bahasa Jepang',
		difficulty: 'beginner',
		category: 'politeness',
		questions: japaneseQuestions.filter(q => q.category === 'politeness')
	},
	{
		id: 'ja-lesson-3',
		title: 'Makanan dan Angka',
		description: 'Pelajari makanan dan angka dalam bahasa Jepang',
		difficulty: 'beginner',
		category: 'basics',
		questions: [...japaneseQuestions.filter(q => q.category === 'food'), ...japaneseQuestions.filter(q => q.category === 'numbers')]
	},
	{
		id: 'ja-lesson-4',
		title: 'Warna Jepang',
		description: 'Pelajari nama-nama warna dalam bahasa Jepang',
		difficulty: 'beginner',
		category: 'colors',
		questions: japaneseQuestions.filter(q => q.category === 'colors')
	}
];

const koreanLessons: Lesson[] = [
	{
		id: 'ko-lesson-1',
		title: 'Salam Dasar Korea',
		description: 'Pelajari cara menyapa dalam bahasa Korea',
		difficulty: 'beginner',
		category: 'greetings',
		questions: koreanQuestions.filter(q => q.category === 'greetings')
	},
	{
		id: 'ko-lesson-2',
		title: 'Kesopanan Korea',
		description: 'Pelajari kata-kata sopan dalam bahasa Korea',
		difficulty: 'beginner',
		category: 'politeness',
		questions: koreanQuestions.filter(q => q.category === 'politeness')
	},
	{
		id: 'ko-lesson-3',
		title: 'Makanan Korea',
		description: 'Pelajari nama-nama makanan dalam bahasa Korea',
		difficulty: 'beginner',
		category: 'food',
		questions: koreanQuestions.filter(q => q.category === 'food')
	},
	{
		id: 'ko-lesson-4',
		title: 'Angka Korea',
		description: 'Pelajari angka dalam bahasa Korea',
		difficulty: 'beginner',
		category: 'numbers',
		questions: koreanQuestions.filter(q => q.category === 'numbers')
	},
	{
		id: 'ko-lesson-5',
		title: 'Warna Korea',
		description: 'Pelajari nama-nama warna dalam bahasa Korea',
		difficulty: 'beginner',
		category: 'colors',
		questions: koreanQuestions.filter(q => q.category === 'colors')
	},
	{
		id: 'ko-lesson-6',
		title: 'Keluarga dan Rumah',
		description: 'Pelajari tentang keluarga dan rumah dalam bahasa Korea',
		difficulty: 'beginner',
		category: 'family-home',
		questions: [...koreanQuestions.filter(q => q.category === 'family'), ...koreanQuestions.filter(q => q.category === 'objects')]
	}
];

export const languages: Language[] = [
	{
		code: 'en',
		name: 'English',
		flag: '🇺🇸',
		lessons: englishLessons
	},
	{
		code: 'es',
		name: 'Español',
		flag: '🇪🇸',
		lessons: spanishLessons
	},
	{
		code: 'fr',
		name: 'Français',
		flag: '🇫🇷',
		lessons: frenchLessons
	},
	{
		code: 'de',
		name: 'Deutsch',
		flag: '🇩🇪',
		lessons: germanLessons
	},
	{
		code: 'it',
		name: 'Italiano',
		flag: '🇮🇹',
		lessons: italianLessons
	},
	{
		code: 'ja',
		name: '日本語',
		flag: '🇯🇵',
		lessons: japaneseLessons
	},
	{
		code: 'ko',
		name: '한국어',
		flag: '🇰🇷',
		lessons: koreanLessons
	}
];

export const getAllQuestions = (): Question[] => {
	return [
		...englishQuestions, 
		...spanishQuestions, 
		...frenchQuestions,
		...germanQuestions,
		...italianQuestions,
		...japaneseQuestions,
		...koreanQuestions
	];
};

export const getQuestionsByLanguage = (languageCode: string): Question[] => {
	const language = languages.find(lang => lang.code === languageCode);
	if (!language) return [];
	
	return language.lessons.flatMap(lesson => lesson.questions);
};

export const getLessonById = (lessonId: string): Lesson | undefined => {
	for (const language of languages) {
		const lesson = language.lessons.find(l => l.id === lessonId);
		if (lesson) return lesson;
	}
	return undefined;
};