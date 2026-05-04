const STORAGE_KEY = 'signbridge_state';
const USER_KEY = 'signbridge_user';
const CONTRAST_KEY = 'signbridge_contrast';

const LESSONS = [
  { id: 'A', title: 'Letter A', category: 'Alphabet', emoji: '🅰️', desc: 'Learn the sign for the letter A.', details: 'Make a fist with the thumb along the side of the fingers.' },
  { id: 'B', title: 'Letter B', category: 'Alphabet', emoji: '🅱️', desc: 'Learn the sign for the letter B.', details: 'Hold your fingers together and point them upward with the thumb folded across the palm.' },
  { id: 'C', title: 'Letter C', category: 'Alphabet', emoji: '🌜', desc: 'Learn the sign for the letter C.', details: 'Curve your hand to form the shape of the letter C.' },
  { id: 'D', title: 'Letter D', category: 'Alphabet', emoji: '↩️', desc: 'Learn the sign for the letter D.', details: 'Make an O shape and lift the index finger upward.' },
  { id: 'E', title: 'Letter E', category: 'Alphabet', emoji: '📧', desc: 'Learn the sign for the letter E.', details: 'Curl your fingers down over your thumb to form a small E.' },
  { id: 'F', title: 'Letter F', category: 'Alphabet', emoji: '🎏', desc: 'Learn the sign for the letter F.', details: 'Touch your thumb and index finger to form a circle with the other fingers extended.' },
  { id: 'hello', title: 'Hello', category: 'Phrase', emoji: '👋', desc: 'A friendly greeting sign.', details: 'Wave your hand outward from your forehead.' },
  { id: 'thank-you', title: 'Thank you', category: 'Phrase', emoji: '🙏', desc: 'A respectful way to say thanks.', details: 'Move your fingertips from your chin outward.' },
  { id: 'water', title: 'Water', category: 'Word', emoji: '💧', desc: 'Sign the word water.', details: 'Tap your index finger to your chin once.' },
  { id: 'doctor', title: 'Doctor', category: 'Word', emoji: '🩺', desc: 'Sign the word doctor.', details: 'Tap your index finger and thumb together on your wrist.' }
];

const QUIZ_QUESTIONS = [
  { id: 'hello', emoji: '👋', correct: 'Hello', options: ['Hello', 'Water', 'Doctor', 'Thank you'] },
  { id: 'water', emoji: '💧', correct: 'Water', options: ['Hello', 'Water', 'Doctor', 'Help'] },
  { id: 'thank-you', emoji: '🙏', correct: 'Thank you', options: ['Yes', 'No', 'Thank you', 'Please'] },
  { id: 'doctor', emoji: '🩺', correct: 'Doctor', options: ['Doctor', 'Hello', 'Goodbye', 'Help'] },
  { id: 'A', emoji: '🅰️', correct: 'Letter A', options: ['Letter B', 'Letter A', 'Letter C', 'Letter D'] },
  { id: 'B', emoji: '🅱️', correct: 'Letter B', options: ['Letter F', 'Letter B', 'Letter E', 'Letter C'] },
  { id: 'Z', emoji: '⚡', correct: 'Letter Z', options: ['Letter Y', 'Letter Z', 'Letter X', 'Letter W'] },
  { id: 'V', emoji: '✌️', correct: 'Letter V', options: ['Letter U', 'Letter V', 'Letter W', 'Letter X'] },
  { id: 'Y', emoji: '🤙', correct: 'Letter Y', options: ['Letter Z', 'Letter Y', 'Letter X', 'Letter V'] },
  { id: 'E', emoji: '📧', correct: 'Letter E', options: ['Letter F', 'Letter E', 'Letter D', 'Letter C'] }
];

const VIDEO_LESSONS = [
  { id: 'hello', title: 'HELLO 👋', description: 'Wave your hand outward from your forehead to say hello.', keywords: ['hello', 'hi', 'greeting', 'hey'], related: ['Good morning', 'Welcome', 'Nice to meet you'] },
  { id: 'thank-you', title: 'THANK YOU 🙏', description: 'Move your fingertips from your chin outward to say thank you.', keywords: ['thank you', 'thanks', 'thankful'], related: ['Please', 'You are welcome', 'Grateful'] },
  { id: 'water', title: 'WATER 💧', description: 'Tap your index finger to your chin once to sign water.', keywords: ['water', 'thirst', 'drink', 'drink water'], related: ['Food', 'Eat', 'Hungry'] },
  { id: 'doctor', title: 'DOCTOR 🩺', description: 'Tap your index finger and thumb together on your wrist to sign doctor.', keywords: ['doctor', 'medical', 'help', 'hospital'], related: ['Nurse', 'Help', 'Emergency'] },
  { id: 'A', title: 'LETTER A 🅰️', description: 'Make a fist with the thumb resting beside your fingers to sign A.', keywords: ['a', 'letter a'], related: ['B', 'C', 'Alphabet'] },
  { id: 'B', title: 'LETTER B 🅱️', description: 'Hold your fingers together and point them upward with the thumb folded across your palm.', keywords: ['b', 'letter b'], related: ['A', 'C', 'Alphabet'] }
];

const EMERGENCY_PHRASES = [
  'Help',
  'Doctor',
  'Water',
  'I am deaf',
  'Need interpreter',
  'Call emergency services'
];

let appState = {
  user: '',
  completedLessons: [],
  streak: 1,
  score: 0,
  tutorialFavorites: [],
  learnedLessons: [],
  lastTutorialId: 'hello'
};

let selectedLessonId = LESSONS[0].id;
let gameState = {
  lives: 3,
  combo: 1,
  active: false,
  currentQuestion: null,
  waiting: false
};

let tutorialState = {
  currentLessonId: 'hello',
  isPlaying: false
};

const ui = {
  loginScreen: document.getElementById('loginScreen'),
  homeScreen: document.getElementById('homeScreen'),
  learnScreen: document.getElementById('learnScreen'),
  gameScreen: document.getElementById('gameScreen'),
  tutorialScreen: document.getElementById('tutorialScreen'),
  emergencyScreen: document.getElementById('emergencyScreen'),
  usernameInput: document.getElementById('usernameInput'),
  loginButton: document.getElementById('loginButton'),
  logoutButton: document.getElementById('logoutButton'),
  greetingLabel: document.getElementById('greetingLabel'),
  greetingName: document.getElementById('greetingName'),
  statLessonsCount: document.getElementById('statLessonsCount'),
  statScoreCount: document.getElementById('statScoreCount'),
  statStreakCount: document.getElementById('statStreakCount'),
  progressLabel: document.getElementById('progressLabel'),
  progressFill: document.getElementById('progressFill'),
  lessonList: document.getElementById('lessonList'),
  lessonCategory: document.getElementById('lessonCategory'),
  lessonTitle: document.getElementById('lessonTitle'),
  lessonText: document.getElementById('lessonText'),
  lessonVideoDescription: document.getElementById('lessonVideoDescription'),
  quickActionSelect: document.getElementById('quickActionSelect'),
  quickActionGo: document.getElementById('quickActionGo'),
  homeLessonEmoji: document.getElementById('homeLessonEmoji'),
  homeLessonCategory: document.getElementById('homeLessonCategory'),
  homeLessonName: document.getElementById('homeLessonName'),
  homeLessonDescription: document.getElementById('homeLessonDescription'),
  homeContinueButton: document.getElementById('homeContinueButton'),
  completeLessonButton: document.getElementById('completeLessonButton'),
  quizEmoji: document.getElementById('quizEmoji'),
  quizOptions: document.getElementById('quizOptions'),
  gameScore: document.getElementById('gameScore'),
  gameLives: document.getElementById('gameLives'),
  gameFeedback: document.getElementById('gameFeedback'),
  gameStartButton: document.getElementById('gameStartButton'),
  gameRestartButton: document.getElementById('gameRestartButton'),
  gameOverCard: document.getElementById('gameOverCard'),
  gameFinalScore: document.getElementById('gameFinalScore'),
  gameCombo: document.getElementById('gameCombo'),
  sentenceInput: document.getElementById('sentenceInput'),
  tutorialTitle: document.getElementById('tutorialTitle'),
  tutorialDescription: document.getElementById('tutorialDescription'),
  relatedWords: document.getElementById('relatedWords'),
  tutorialCaption: document.getElementById('tutorialCaption'),
  tutorialVideoIcon: document.getElementById('tutorialVideoIcon'),
  tutorialVideoLabel: document.getElementById('tutorialVideoLabel'),
  tutorialPlay: document.getElementById('tutorialPlay'),
  tutorialPause: document.getElementById('tutorialPause'),
  tutorialReplay: document.getElementById('tutorialReplay'),
  tutorialFavorite: document.getElementById('tutorialFavorite'),
  tutorialLearned: document.getElementById('tutorialLearned'),
  tutorialHint: document.getElementById('tutorialHint'),
  emergencyButtons: document.getElementById('emergencyButtons'),
  contrastToggle: document.getElementById('contrastToggle'),
  navButtons: Array.from(document.querySelectorAll('.nav-button')),
  screenButtons: Array.from(document.querySelectorAll('[data-screen]'))
};

function loadState() {
  const savedState = localStorage.getItem(STORAGE_KEY);
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      appState = { ...appState, ...parsed };
    } catch (_e) {
      appState = { user: '', completedLessons: [], streak: 1, score: 0, tutorialFavorites: [], learnedLessons: [], lastTutorialId: 'hello' };
    }
  }
  const savedUser = localStorage.getItem(USER_KEY);
  if (savedUser) appState.user = savedUser;
  const contrastMode = localStorage.getItem(CONTRAST_KEY);
  if (contrastMode === 'true') document.body.classList.add('high-contrast');
  if (appState.lastTutorialId) tutorialState.currentLessonId = appState.lastTutorialId;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  localStorage.setItem(USER_KEY, appState.user);
  localStorage.setItem(CONTRAST_KEY, document.body.classList.contains('high-contrast'));
}

function initApp() {
  loadState();
  attachEvents();
  renderLessons();
  renderEmergencyButtons();
  renderDashboard();
  renderHomeLesson();
  renderTutorialLesson(tutorialState.currentLessonId);
  resetGame();
  if (appState.user) {
    ui.usernameInput.value = appState.user;
    updateGreeting();
    setScreen('homeScreen');
  } else {
    setScreen('loginScreen');
  }
}

function attachEvents() {
  ui.loginButton.addEventListener('click', loginUser);
  ui.logoutButton.addEventListener('click', logoutUser);
  ui.completeLessonButton.addEventListener('click', completeLesson);
  ui.homeContinueButton.addEventListener('click', () => {
    const next = getNextLesson();
    selectLesson(next.id);
    setScreen('learnScreen');
  });
  ui.quickActionGo.addEventListener('click', () => setScreen(ui.quickActionSelect.value));
  ui.gameStartButton.addEventListener('click', startGame);
  ui.gameRestartButton.addEventListener('click', resetGame);
  ui.sentenceInput.addEventListener('input', handleSentenceInput);
  ui.tutorialPlay.addEventListener('click', () => setTutorialPlay(true));
  ui.tutorialPause.addEventListener('click', () => setTutorialPlay(false));
  ui.tutorialReplay.addEventListener('click', replayTutorial);
  ui.tutorialFavorite.addEventListener('click', toggleTutorialFavorite);
  ui.tutorialLearned.addEventListener('click', toggleTutorialLearned);
  ui.contrastToggle.addEventListener('click', toggleContrastMode);
  ui.screenButtons.forEach((button) => {
    button.addEventListener('click', () => setScreen(button.dataset.screen));
  });
}

function loginUser() {
  const name = ui.usernameInput.value.trim();
  if (!name) {
    ui.usernameInput.focus();
    return;
  }
  appState.user = name;
  saveState();
  updateGreeting();
  renderDashboard();
  setScreen('homeScreen');
}

function logoutUser() {
  appState.user = '';
  saveState();
  setScreen('loginScreen');
}

function updateGreeting() {
  ui.greetingLabel.textContent = `Hello, ${appState.user}`;
  ui.greetingName.textContent = 'Ready to learn sign language today?';
}

function renderDashboard() {
  const completed = appState.completedLessons.length;
  const total = LESSONS.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  ui.statLessonsCount.textContent = completed;
  ui.statScoreCount.textContent = appState.score;
  ui.statStreakCount.textContent = appState.streak;
  ui.progressLabel.textContent = `${completed} / ${total} lessons`;
  ui.progressFill.style.width = `${percent}%`;
  renderHomeLesson();
}

function getNextLesson() {
  return LESSONS.find((lesson) => !appState.completedLessons.includes(lesson.id)) || LESSONS[0];
}

function renderHomeLesson() {
  const lesson = getNextLesson();
  ui.homeLessonEmoji.textContent = lesson.emoji;
  ui.homeLessonCategory.textContent = lesson.category;
  ui.homeLessonName.textContent = lesson.title;
  ui.homeLessonDescription.textContent = lesson.desc;
  ui.homeContinueButton.textContent = appState.completedLessons.includes(lesson.id) ? 'Review lesson' : 'Continue lesson';
}

function renderLessons() {
  ui.lessonList.innerHTML = '';
  LESSONS.forEach((lesson) => {
    const card = document.createElement('article');
    card.className = 'lesson-card';
    if (appState.completedLessons.includes(lesson.id)) card.classList.add('completed');
    if (lesson.id === selectedLessonId) card.classList.add('active');
    card.innerHTML = `\n      <div>\n        <p class="eyebrow">${lesson.category}</p>\n        <h3>${lesson.title}</h3>\n        <p>${lesson.desc}</p>\n      </div>\n      <button type="button">${appState.completedLessons.includes(lesson.id) ? 'Completed' : 'Open'}</button>\n    `;
    card.querySelector('button').addEventListener('click', () => selectLesson(lesson.id));
    ui.lessonList.append(card);
  });
}

function selectLesson(lessonId) {
  selectedLessonId = lessonId;
  renderLessons();
  populateLessonDetail(lessonId);
}

function populateLessonDetail(lessonId) {
  const lesson = LESSONS.find((item) => item.id === lessonId) || LESSONS[0];
  selectedLessonId = lesson.id;
  ui.lessonCategory.textContent = lesson.category;
  ui.lessonTitle.textContent = lesson.title;
  ui.lessonText.textContent = lesson.details;
  ui.lessonVideoDescription.textContent = lesson.desc;
  ui.completeLessonButton.textContent = appState.completedLessons.includes(lesson.id) ? 'Already completed' : 'Mark as completed';
  ui.completeLessonButton.disabled = appState.completedLessons.includes(lesson.id);
}

function completeLesson() {
  if (!selectedLessonId || appState.completedLessons.includes(selectedLessonId)) return;
  appState.completedLessons.push(selectedLessonId);
  appState.score += 15;
  appState.streak += 1;
  saveState();
  renderLessons();
  populateLessonDetail(selectedLessonId);
  renderDashboard();
}

function startGame() {
  if (gameState.active) return;
  gameState.lives = 3;
  gameState.combo = 1;
  gameState.active = true;
  gameState.waiting = false;
  ui.gameOverCard.classList.add('hidden');
  ui.gameStartButton.textContent = 'Keep learning';
  setGameFeedback('Correct answers build your streak.', 'neutral');
  nextGameQuestion();
  updateGameUI();
}

function resetGame() {
  gameState.active = false;
  gameState.lives = 3;
  gameState.combo = 1;
  ui.gameOverCard.classList.add('hidden');
  ui.gameStartButton.disabled = false;
  ui.quizOptions.innerHTML = '';
  setGameFeedback('Press start to begin the endless challenge.', 'neutral');
  updateGameUI();
}

function nextGameQuestion() {
  if (!gameState.active) return;
  const question = getRandomQuestion();
  gameState.currentQuestion = question;
  renderGameQuestion(question);
}

function getRandomQuestion() {
  const candidate = QUIZ_QUESTIONS[Math.floor(Math.random() * QUIZ_QUESTIONS.length)];
  if (gameState.currentQuestion && candidate.id === gameState.currentQuestion.id) {
    return getRandomQuestion();
  }
  return candidate;
}

function renderGameQuestion(question) {
  ui.quizEmoji.textContent = question.emoji;
  ui.quizOptions.innerHTML = '';
  const options = shuffleArray(question.options);
  options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option;
    button.className = 'answer-button';
    button.addEventListener('click', () => handleGameAnswer(option));
    ui.quizOptions.append(button);
  });
  updateGameUI();
}

function handleGameAnswer(selected) {
  if (!gameState.active || gameState.waiting) return;
  gameState.waiting = true;
  const correct = gameState.currentQuestion.correct;
  const buttons = Array.from(ui.quizOptions.querySelectorAll('button'));
  buttons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === correct) button.classList.add('correct');
    if (button.textContent === selected && selected !== correct) button.classList.add('wrong');
  });
  if (selected === correct) {
    gameState.combo += 1;
    appState.score += 10 * gameState.combo;
    saveState();
    setGameFeedback('Great! Keep the streak alive.', 'correct');
  } else {
    gameState.combo = 1;
    gameState.lives -= 1;
    setGameFeedback('That one was wrong. Try the next sign.', 'wrong');
  }
  updateGameUI();
  if (gameState.lives <= 0) {
    setTimeout(() => gameOver(), 650);
    return;
  }
  setTimeout(() => {
    gameState.waiting = false;
    nextGameQuestion();
  }, 800);
}

function updateGameUI() {
  ui.gameScore.textContent = appState.score;
  ui.gameLives.textContent = gameState.lives > 0 ? '❤️'.repeat(gameState.lives) : '💔';
  ui.gameCombo.textContent = `Combo x${gameState.combo}`;
}

function setGameFeedback(message, type) {
  ui.gameFeedback.textContent = message;
  ui.gameFeedback.style.color = type === 'correct' ? '#166534' : type === 'wrong' ? '#b91c1c' : 'var(--muted)';
}

function gameOver() {
  gameState.active = false;
  ui.gameOverCard.classList.remove('hidden');
  ui.gameFinalScore.textContent = `${appState.score} XP`;
  ui.gameStartButton.textContent = 'Restart challenge';
  ui.gameStartButton.disabled = false;
  saveState();
}

function renderTutorialLesson(lessonId) {
  const lesson = VIDEO_LESSONS.find((item) => item.id === lessonId) || VIDEO_LESSONS[0];
  tutorialState.currentLessonId = lesson.id;
  appState.lastTutorialId = lesson.id;
  saveState();
  ui.tutorialTitle.textContent = `Sign: ${lesson.title}`;
  ui.tutorialDescription.textContent = lesson.description;
  ui.tutorialVideoLabel.textContent = lesson.title;
  ui.tutorialCaption.textContent = `This lesson covers ${lesson.title}. ${lesson.description}`;
  ui.sentenceInput.placeholder = `Try typing words like "${lesson.keywords[0]}"`;
  ui.relatedWords.innerHTML = lesson.related.map((word) => `<span class="related-chip">${word}</span>`).join('');
  updateTutorialButtons();
}

function handleSentenceInput(event) {
  const input = event.target.value.trim().toLowerCase();
  if (!input) {
    ui.tutorialHint.textContent = 'Type a word, phrase, or sentence to match a sign tutorial.';
    return;
  }
  const match = VIDEO_LESSONS.find((lesson) =>
    lesson.keywords.some((keyword) => input.includes(keyword))
  );
  if (match) {
    renderTutorialLesson(match.id);
    ui.tutorialHint.textContent = `Loaded lesson for “${match.title}”.`;
  } else {
    ui.tutorialHint.textContent = 'No exact match yet. Try phrases like "hello" or "I need help".';
  }
}

function setTutorialPlay(isPlaying) {
  tutorialState.isPlaying = isPlaying;
  ui.tutorialVideoIcon.textContent = isPlaying ? '⏸' : '▶';
  ui.tutorialCaption.textContent = isPlaying
    ? 'Playing tutorial animation. Use pause to stop.'
    : 'Paused. Press play to resume the sign demo.';
}

function replayTutorial() {
  setTutorialPlay(true);
  ui.tutorialCaption.textContent = 'Replaying the sign tutorial from the beginning.';
}

function toggleTutorialFavorite() {
  const id = tutorialState.currentLessonId;
  const index = appState.tutorialFavorites.indexOf(id);
  if (index >= 0) {
    appState.tutorialFavorites.splice(index, 1);
  } else {
    appState.tutorialFavorites.push(id);
  }
  saveState();
  updateTutorialButtons();
}

function toggleTutorialLearned() {
  const id = tutorialState.currentLessonId;
  const index = appState.learnedLessons.indexOf(id);
  if (index >= 0) {
    appState.learnedLessons.splice(index, 1);
  } else {
    appState.learnedLessons.push(id);
  }
  saveState();
  updateTutorialButtons();
}

function updateTutorialButtons() {
  const favorite = appState.tutorialFavorites.includes(tutorialState.currentLessonId);
  const learned = appState.learnedLessons.includes(tutorialState.currentLessonId);
  ui.tutorialFavorite.textContent = favorite ? '📍' : '📌';
  ui.tutorialFavorite.setAttribute('aria-label', favorite ? 'Remove favorite' : 'Add to favorites');
  ui.tutorialLearned.textContent = learned ? '✓' : '✔';
  ui.tutorialLearned.setAttribute('aria-label', learned ? 'Mark as not learned' : 'Mark as learned');
}

function renderEmergencyButtons() {
  ui.emergencyButtons.innerHTML = '';
  EMERGENCY_PHRASES.forEach((phrase) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'emergency-button';
    button.textContent = phrase;
    button.addEventListener('click', () => speakPhrase(phrase));
    ui.emergencyButtons.append(button);
  });
}

function speakPhrase(phrase) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }
}

function setScreen(screenId) {
  ['loginScreen', 'homeScreen', 'learnScreen', 'gameScreen', 'tutorialScreen', 'emergencyScreen'].forEach((id) => {
    const element = document.getElementById(id);
    if (element) element.classList.toggle('active-screen', id === screenId);
  });
  ui.navButtons.forEach((button) => {
    button.classList.toggle('active-nav', button.dataset.screen === screenId);
  });
  if (screenId === 'homeScreen') renderDashboard();
  if (screenId === 'learnScreen') renderLessons();
  if (screenId === 'tutorialScreen') renderTutorialLesson(tutorialState.currentLessonId);
}

function toggleContrastMode() {
  document.body.classList.toggle('high-contrast');
  localStorage.setItem(CONTRAST_KEY, document.body.classList.contains('high-contrast'));
}

function shuffleArray(array) {
  return array.slice().sort(() => Math.random() - 0.5);
}

window.addEventListener('DOMContentLoaded', initApp);
