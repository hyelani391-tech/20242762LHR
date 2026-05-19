// Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let currentTheme = 'dark'; // Default theme
    let currentCategory = null;
    let quizState = {
        questions: [],
        currentIndex: 0,
        score: 0
    };
    let chatState = {
        scenarioId: null,
        scenario: null,
        currentStep: null
    };
    let bookmarks = new Set(JSON.parse(localStorage.getItem('bookmarks') || '[]'));

    // --- DOM Elements ---
    const mainContent = document.getElementById('main-content');
    const homeLink = document.getElementById('home-link');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const reviewLink = document.getElementById('review-link');

    // --- Templates ---
    const templates = {
        home: document.getElementById('home-template'),
        categoryCard: document.getElementById('category-card-template'),
        categoryView: document.getElementById('category-view-template'),
        expressionCard: document.getElementById('expression-card-template'),
        quizView: document.getElementById('quiz-view-template'),
        chatView: document.getElementById('chat-view-template')
    };

    // --- Initialization ---
    initTheme();
    renderHome();

    // --- Event Listeners ---
    homeLink.addEventListener('click', renderHome);
    themeToggleBtn.addEventListener('click', toggleTheme);
    reviewLink.addEventListener('click', renderReview);

    // --- Theme Management ---
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            currentTheme = savedTheme;
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            currentTheme = 'light';
        }
        applyTheme();
    }

    function toggleTheme() {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', currentTheme);
        applyTheme();
    }

    function applyTheme() {
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeToggleBtn.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
    }

    // --- Core Rendering Functions ---
    function clearMainContent() {
        mainContent.innerHTML = '';
    }

    function renderHome() {
        clearMainContent();
        const clone = templates.home.content.cloneNode(true);
        const container = clone.getElementById('category-container');

        mockData.categories.forEach(cat => {
            const cardClone = templates.categoryCard.content.cloneNode(true);
            const card = cardClone.querySelector('.category-card');
            cardClone.querySelector('.card-icon').textContent = cat.icon;
            cardClone.querySelector('.card-title').textContent = cat.title;
            cardClone.querySelector('.card-desc').textContent = cat.description;
            
            card.addEventListener('click', () => renderCategory(cat.id));
            // Accessibility support
            card.addEventListener('keydown', (e) => {
                if(e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    renderCategory(cat.id);
                }
            });
            
            container.appendChild(cardClone);
        });

        mainContent.appendChild(clone);
    }

    function renderCategory(categoryId) {
        currentCategory = mockData.categories.find(c => c.id === categoryId);
        if (!currentCategory) return;

        clearMainContent();
        const clone = templates.categoryView.content.cloneNode(true);
        
        clone.getElementById('category-title').textContent = `${currentCategory.icon} ${currentCategory.title}`;
        clone.getElementById('back-to-home').addEventListener('click', renderHome);
        
        // Setup Quiz button
        const startQuizBtn = clone.getElementById('start-quiz-btn');
        if (mockData.quizzes[categoryId] && mockData.quizzes[categoryId].length > 0) {
            startQuizBtn.style.display = 'inline-block';
            startQuizBtn.addEventListener('click', () => startQuiz(categoryId));
        } else {
            startQuizBtn.style.display = 'none'; // Hide if no quizzes
        }

        // Setup Chat button
        const startChatBtn = clone.getElementById('start-chat-btn');
        if (mockData.chatScenarios && mockData.chatScenarios[categoryId]) {
            startChatBtn.style.display = 'inline-block';
            startChatBtn.addEventListener('click', () => startChat(categoryId));
        } else {
            startChatBtn.style.display = 'none';
        }

        const container = clone.getElementById('expression-container');
        const expressions = mockData.expressions[categoryId] || [];

        expressions.forEach(exp => {
            if (categoryId === 'lms') {
                const guideClone = document.getElementById('guide-card-template').content.cloneNode(true);
                guideClone.querySelector('.guide-title').textContent = exp.title;
                
                const card = guideClone.querySelector('.guide-card');
                card.addEventListener('click', () => {
                    openModal(exp.image, exp.description);
                });
                
                container.appendChild(guideClone);
            } else {
                const expClone = templates.expressionCard.content.cloneNode(true);
                expClone.querySelector('.korean-text').textContent = exp.korean;
                expClone.querySelector('.english-text').textContent = exp.english;
                
                if (exp.image) {
                    const imgEl = expClone.querySelector('.expression-image');
                    if (imgEl) {
                        imgEl.src = exp.image;
                        imgEl.style.display = 'block';
                    }
                }
                
                // Audio Playback
                const playBtn = expClone.querySelector('.play-audio-btn');
                playBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    playAudio(exp.korean);
                });

                // Bookmark toggle
                const bookmarkBtn = expClone.querySelector('.bookmark-btn');
                if (bookmarks.has(exp.id)) {
                    bookmarkBtn.classList.add('active');
                    bookmarkBtn.textContent = '🌟';
                }
                
                bookmarkBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    if (bookmarks.has(exp.id)) {
                        bookmarks.delete(exp.id);
                        this.classList.remove('active');
                        this.textContent = '⭐';
                    } else {
                        bookmarks.add(exp.id);
                        this.classList.add('active');
                        this.textContent = '🌟';
                    }
                    localStorage.setItem('bookmarks', JSON.stringify([...bookmarks]));
                    
                    this.style.transform = 'scale(1.2)';
                    setTimeout(() => this.style.transform = 'scale(1)', 200);
                });

                container.appendChild(expClone);
            }
        });

        mainContent.appendChild(clone);
    }

    // --- Audio (Text-to-Speech) ---
    function playAudio(text) {
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'ko-KR'; // Korean
            utterance.rate = 0.9; // Slightly slower for learning
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Sorry, your browser does not support text-to-speech.');
        }
    }

    // --- Quiz Logic ---
    function startQuiz(categoryId) {
        const questions = mockData.quizzes[categoryId];
        if (!questions || questions.length === 0) return;

        quizState = {
            questions: [...questions],
            currentIndex: 0,
            score: 0
        };

        renderQuizQuestion();
    }

    function renderQuizQuestion() {
        clearMainContent();
        const clone = templates.quizView.content.cloneNode(true);
        
        const qData = quizState.questions[quizState.currentIndex];
        
        clone.getElementById('back-to-category').addEventListener('click', () => renderCategory(currentCategory.id));
        clone.getElementById('current-q').textContent = quizState.currentIndex + 1;
        clone.getElementById('total-q').textContent = quizState.questions.length;
        clone.getElementById('quiz-question-text').textContent = qData.question;
        
        const optionsContainer = clone.getElementById('quiz-options-container');
        qData.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.textContent = opt;
            btn.addEventListener('click', () => handleQuizAnswer(index, btn, optionsContainer));
            optionsContainer.appendChild(btn);
        });

        // Retry button setup
        clone.getElementById('retry-quiz-btn').addEventListener('click', () => startQuiz(currentCategory.id));

        mainContent.appendChild(clone);
    }

    function handleQuizAnswer(selectedIndex, selectedBtn, optionsContainer) {
        const qData = quizState.questions[quizState.currentIndex];
        const isCorrect = selectedIndex === qData.answer;
        
        // Disable all buttons to prevent multiple clicks
        const buttons = optionsContainer.querySelectorAll('.quiz-option');
        buttons.forEach(btn => btn.disabled = true);

        if (isCorrect) {
            selectedBtn.classList.add('correct');
            quizState.score++;
        } else {
            selectedBtn.classList.add('wrong');
            // Highlight correct answer
            buttons[qData.answer].classList.add('correct');
        }

        // Wait a moment before moving to next question or showing results
        setTimeout(() => {
            quizState.currentIndex++;
            if (quizState.currentIndex < quizState.questions.length) {
                renderQuizQuestion();
            } else {
                showQuizResults();
            }
        }, 1500);
    }

    function showQuizResults() {
        document.getElementById('quiz-card').style.display = 'none';
        const resultsDiv = document.getElementById('quiz-results');
        resultsDiv.style.display = 'block';
        
        document.getElementById('score-text').textContent = 
            `${quizState.score} / ${quizState.questions.length}`;
    }

    // --- Review Bookmarks ---
    function renderReview() {
        clearMainContent();
        const clone = templates.categoryView.content.cloneNode(true);
        
        clone.getElementById('category-title').textContent = `⭐ 즐겨찾기 복습 (Review)`;
        clone.getElementById('back-to-home').addEventListener('click', renderHome);
        clone.getElementById('start-quiz-btn').style.display = 'none'; // No quiz for mixed review yet

        const container = clone.getElementById('expression-container');
        
        // Collect all bookmarked expressions
        let allBookmarked = [];
        Object.keys(mockData.expressions).forEach(cat => {
            const exps = mockData.expressions[cat].filter(e => bookmarks.has(e.id));
            allBookmarked = allBookmarked.concat(exps);
        });

        if (allBookmarked.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding:2rem; color:var(--text-secondary);">아직 즐겨찾기한 표현이 없습니다.<br>(No bookmarked expressions yet.)</p>';
        } else {
            allBookmarked.forEach(exp => {
                const expClone = templates.expressionCard.content.cloneNode(true);
                expClone.querySelector('.korean-text').textContent = exp.korean;
                expClone.querySelector('.english-text').textContent = exp.english;
                
                const playBtn = expClone.querySelector('.play-audio-btn');
                playBtn.addEventListener('click', () => playAudio(exp.korean));

                const bookmarkBtn = expClone.querySelector('.bookmark-btn');
                bookmarkBtn.classList.add('active');
                bookmarkBtn.textContent = '🌟';
                
                bookmarkBtn.addEventListener('click', function() {
                    bookmarks.delete(exp.id);
                    localStorage.setItem('bookmarks', JSON.stringify([...bookmarks]));
                    // Re-render review page to remove the item immediately
                    renderReview();
                });

                container.appendChild(expClone);
            });
        }

        mainContent.appendChild(clone);
    }

    // --- Chat Logic ---
    function startChat(categoryId) {
        const scenario = mockData.chatScenarios[categoryId];
        if (!scenario) return;

        chatState = {
            scenarioId: categoryId,
            scenario: scenario,
            currentStep: scenario.steps[0]
        };

        clearMainContent();
        const clone = templates.chatView.content.cloneNode(true);
        clone.getElementById('back-to-category-from-chat').addEventListener('click', () => renderCategory(currentCategory.id));
        clone.getElementById('chat-title').textContent = scenario.title;
        
        const textInput = clone.getElementById('chat-text-input');
        const sendBtn = clone.getElementById('chat-send-btn');
        sendBtn.addEventListener('click', () => handleChatSubmit(textInput));
        textInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleChatSubmit(textInput);
        });

        mainContent.appendChild(clone);

        // Start scenario with a slight delay
        setTimeout(() => renderChatStep(), 500);
    }

    function renderChatStep() {
        if (!chatState.currentStep) return;
        
        appendChatMessage(chatState.currentStep.bot, 'bot', chatState.currentStep.image);
        
        const inputArea = document.getElementById('chat-input-area');
        const textInput = document.getElementById('chat-text-input');
        
        if (inputArea && textInput) {
            inputArea.style.display = 'flex';
            textInput.value = '';
            textInput.focus();
        }
        
        scrollToBottom();
    }

    function handleChatSubmit(textInput) {
        if (!textInput) textInput = document.getElementById('chat-text-input');
        const userText = textInput.value.trim();
        if (!userText) return;

        textInput.value = '';
        document.getElementById('chat-input-area').style.display = 'none';

        appendChatMessage(userText, 'user');

        const step = chatState.currentStep;
        
        // Meaning-based evaluation (Fuzzy Matching)
        // 1. Remove punctuation and special characters, keep only words and spaces
        const cleanStr = (str) => str.replace(/[^\w\s가-힣]/g, '');
        const cleanedUser = cleanStr(userText);
        const cleanedExpected = cleanStr(step.expected);
        
        // 2. Split expected into words
        const expectedWords = cleanedExpected.split(/\s+/).filter(w => w.length > 0);
        
        // 3. Check if user input contains at least 50% of the expected words
        let matchCount = 0;
        expectedWords.forEach(word => {
            // Check if the word is in the user's input (even without exact spacing)
            if (cleanedUser.replace(/\s+/g, '').includes(word)) {
                matchCount++;
            }
        });
        
        const isCorrect = (expectedWords.length === 0) || (matchCount / expectedWords.length) >= 0.5;

        setTimeout(() => {
            if (isCorrect) {
                if (step.next === 'end_success') {
                    appendChatMessage(chatState.scenario.end_success, 'bot');
                } else {
                    const nextStep = chatState.scenario.steps.find(s => s.id === step.next);
                    if (nextStep) {
                        chatState.currentStep = nextStep;
                        renderChatStep();
                    }
                }
            } else {
                let failMsg = chatState.scenario.end_fail.replace('{expected}', step.expected);
                appendChatMessage(failMsg, 'bot');
                
                // Do NOT advance step. Re-enable input so user can try again.
                setTimeout(() => {
                    const inputArea = document.getElementById('chat-input-area');
                    const textInput = document.getElementById('chat-text-input');
                    if (inputArea && textInput) {
                        inputArea.style.display = 'flex';
                        textInput.value = '';
                        textInput.focus();
                        scrollToBottom();
                    }
                }, 1000);
            }
        }, 1000);
    }

    function appendChatMessage(text, sender, imageUrl = null) {
        const messagesContainer = document.getElementById('chat-messages');
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        
        if (imageUrl) {
            const img = document.createElement('img');
            img.src = imageUrl;
            img.style.maxWidth = '100%';
            img.style.maxHeight = '200px';
            img.style.objectFit = 'contain';
            img.style.borderRadius = 'var(--radius-sm)';
            img.style.marginBottom = '0.5rem';
            img.style.border = '1px solid var(--border)';
            bubble.appendChild(img);
        }
        
        const textSpan = document.createElement('div');
        textSpan.textContent = text;
        bubble.appendChild(textSpan);
        
        messagesContainer.appendChild(bubble);
        
        // Play audio if it's bot
        if (sender === 'bot') {
            playAudio(text);
        }
        scrollToBottom();
    }
    
    function scrollToBottom() {
        const messagesContainer = document.getElementById('chat-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    // --- Modal Logic ---
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    
    // We add listener directly to close button instead of querying it globally if it might not be initialized, but it's hardcoded in HTML.
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-modal')) {
            closeModal();
        } else if (e.target === modal) {
            closeModal();
        }
    });

    function openModal(imageSrc, description) {
        if (!modal) return;
        modalImage.src = imageSrc;
        modalDescription.textContent = description;
        modal.style.display = 'flex';
    }

    function closeModal() {
        if (!modal) return;
        modal.style.display = 'none';
        modalImage.src = '';
        modalDescription.textContent = '';
    }
});
