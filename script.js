// Donation button handling
document.querySelectorAll('.donation-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.donation-btn').forEach(b => {
            b.classList.remove('bg-emerald-600', 'text-white', 'border-emerald-600');
            b.classList.add('bg-white', 'text-emerald-700', 'border-emerald-200');
        });
        this.classList.remove('bg-white', 'text-emerald-700', 'border-emerald-200');
        this.classList.add('bg-emerald-600', 'text-white', 'border-emerald-600');
    });
});

function showDonationMessage() {
    const msg = document.getElementById('donation-message');
    msg.classList.remove('hidden');
    setTimeout(() => {
        msg.classList.add('hidden');
    }, 3000);
}

// Newsletter form handling
document.getElementById('newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const form = e.target;
    const successMsg = document.getElementById('newsletter-success');
    
    form.classList.add('hidden');
    successMsg.classList.remove('hidden');
    
    setTimeout(() => {
        form.reset();
        form.classList.remove('hidden');
        successMsg.classList.add('hidden');
    }, 5000);
});

// Quiz Data
const quizQuestions = [
    {
        question: "What is the primary greenhouse gas responsible for global warming?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correct: 1,
        category: "Climate Science"
    },
    {
        question: "Which renewable energy source harnesses the power of the sun?",
        options: ["Wind Power", "Hydroelectric", "Solar Energy", "Geothermal"],
        correct: 2,
        category: "Sustainable Practices"
    },
    {
        question: "What percentage of the Earth's surface is covered by water?",
        options: ["61%", "71%", "81%", "51%"],
        correct: 1,
        category: "Fun Facts"
    },
    {
        question: "Which international agreement aims to limit global temperature rise to 1.5°C?",
        options: ["Kyoto Protocol", "Paris Agreement", "Montreal Protocol", "Geneva Convention"],
        correct: 1,
        category: "Environmental Policies"
    },
    {
        question: "What is the process by which plants absorb CO2 and release oxygen?",
        options: ["Respiration", "Photosynthesis", "Fermentation", "Combustion"],
        correct: 1,
        category: "Climate Science"
    },
    {
        question: "Which of these is NOT a fossil fuel?",
        options: ["Coal", "Natural Gas", "Solar Energy", "Oil"],
        correct: 2,
        category: "Sustainable Practices"
    },
    {
        question: "The Great Barrier Reef is located off the coast of which country?",
        options: ["Brazil", "Australia", "Thailand", "Mexico"],
        correct: 1,
        category: "Fun Facts"
    },
    {
        question: "What does 'Biodiversity' refer to?",
        options: ["Biofuel production", "Variety of life in all forms", "Biological warfare", "Medical research"],
        correct: 1,
        category: "Climate Science"
    }
];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

// DOM Elements
const quizStart = document.getElementById('quiz-start');
const quizQuestion = document.getElementById('quiz-question');
const quizResults = document.getElementById('quiz-results');
const currentQuestionEl = document.getElementById('current-question');
const currentScoreEl = document.getElementById('current-score');
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const progressBarEl = document.getElementById('progress-bar');
const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');
const suggestionsListEl = document.getElementById('suggestions-list');
const resultIconEl = document.getElementById('result-icon');

// Corner Navigation Toggle
const sidebar = document.getElementById('sidebar');
const cornerToggle = document.getElementById('corner-toggle');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const sidebarClose = document.getElementById('sidebar-close');
const toggleIcon = document.getElementById('toggle-icon');

function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.remove('hidden');
    setTimeout(() => sidebarOverlay.classList.add('active'), 10);
    // Change icon to indicate open state
    toggleIcon.setAttribute('data-lucide', 'chevron-left');
    lucide.createIcons();
    // Hide toggle button when sidebar is open
    document.getElementById('corner-toggle').classList.add('hidden');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    setTimeout(() => sidebarOverlay.classList.add('hidden'), 300);
    // Change icon back to grid
    toggleIcon.setAttribute('data-lucide', 'layout-grid');
    lucide.createIcons();
    // Show toggle button when sidebar is closed
    document.getElementById('corner-toggle').classList.remove('hidden');
}

function toggleSidebar() {
    if (sidebar.classList.contains('open')) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

// Event listeners
cornerToggle?.addEventListener('click', toggleSidebar);
sidebarClose?.addEventListener('click', closeSidebar);
sidebarOverlay?.addEventListener('click', closeSidebar);

// Close sidebar when clicking navigation links (mobile friendly)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
            closeSidebar();
        }
    });
});

// Close on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
    }
});

// Active navigation highlighting
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            mobileMenu.classList.add('hidden');
        }
    });
});

// Navbar background on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md');
    } else {
        navbar.classList.remove('shadow-md');
    }
});

// Quiz Functions
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    quizStart.classList.add('hidden');
    quizResults.classList.add('hidden');
    quizQuestion.classList.remove('hidden');
    
    updateQuizUI();
}

function updateQuizUI() {
    const question = quizQuestions[currentQuestionIndex];
    
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    currentScoreEl.textContent = score;
    questionTextEl.textContent = question.question;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBarEl.style.width = `${progress}%`;
    
    // Clear and populate options
    optionsContainerEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option w-full text-left p-4 rounded-xl bg-white border-2 border-earth-200 hover:border-emerald-500 hover:bg-emerald-50 transition-all duration-200 flex items-center gap-3';
        button.innerHTML = `
            <span class="w-8 h-8 rounded-full bg-earth-100 text-earth-700 font-bold flex items-center justify-center text-sm flex-shrink-0">${String.fromCharCode(65 + index)}</span>
            <span class="text-earth-800 font-medium">${option}</span>
        `;
        button.onclick = () => selectAnswer(index);
        optionsContainerEl.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.correct;
    
    // Update buttons
    const buttons = optionsContainerEl.querySelectorAll('button');
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        btn.style.cursor = 'default';
        
        if (idx === question.correct) {
            btn.classList.add('correct');
            btn.querySelector('span:first-child').classList.add('bg-emerald-500', 'text-white');
        } else if (idx === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
            btn.querySelector('span:first-child').classList.add('bg-red-500', 'text-white');
        }
    });
    
    if (isCorrect) {
        score++;
        currentScoreEl.textContent = score;
    }
    
    userAnswers.push({
        question: question.question,
        correct: isCorrect,
        category: question.category
    });
    
    // Wait before next question
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            updateQuizUI();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    quizQuestion.classList.add('hidden');
    quizResults.classList.remove('hidden');
    
    finalScoreEl.textContent = score;
    
    // Determine message and icon based on score
    let message = '';
    let iconHtml = '';
    let suggestions = [];
    
    if (score === 8) {
        message = "Perfect score! You're a climate expert! 🌟";
        iconHtml = '<i data-lucide="trophy" class="h-12 w-12 text-yellow-500"></i>';
        resultIconEl.className = 'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 bg-yellow-100';
        suggestions = [
            "Consider becoming a volunteer educator to teach others",
            "Explore our advanced resources on climate policy",
            "Join our expert panel discussions on renewable energy"
        ];
    } else if (score >= 6) {
        message = "Great job! You know your stuff! 🌿";
        iconHtml = '<i data-lucide="award" class="h-12 w-12 text-emerald-600"></i>';
        resultIconEl.className = 'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 bg-emerald-100';
        suggestions = [
            "Review our resources on topics you missed",
            "Join a local climate action group",
            "Subscribe to our newsletter for weekly climate tips"
        ];
    } else if (score >= 4) {
        message = "Good effort! There's always more to learn. 📚";
        iconHtml = '<i data-lucide="book-open" class="h-12 w-12 text-blue-600"></i>';
        resultIconEl.className = 'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 bg-blue-100';
        suggestions = [
            "Check out our beginner's guide to climate change",
            "Watch our educational video series",
            "Take the quiz again after exploring our resources"
        ];
    } else {
        message = "Keep learning! Every expert started somewhere. 🌱";
        iconHtml = '<i data-lucide="sprout" class="h-12 w-12 text-green-600"></i>';
        resultIconEl.className = 'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 bg-green-100';
        suggestions = [
            "Start with our 'Climate Change 101' article",
            "Attend one of our introductory workshops",
            "Follow us on social media for daily facts"
        ];
    }
    
    resultMessageEl.textContent = message;
    resultIconEl.innerHTML = iconHtml;
    
    // Add category-specific suggestions based on wrong answers
    const wrongCategories = userAnswers.filter(a => !a.correct).map(a => a.category);
    if (wrongCategories.includes('Climate Science')) {
        suggestions.push("Focus on understanding basic climate science concepts");
    }
    if (wrongCategories.includes('Environmental Policies')) {
        suggestions.push("Learn more about international environmental agreements");
    }
    
    // Populate suggestions
    suggestionsListEl.innerHTML = suggestions.map(s => `
        <li class="flex items-start gap-2">
            <i data-lucide="check" class="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0"></i>
            <span>${s}</span>
        </li>
    `).join('');
    
    // Re-initialize icons for dynamically added content
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function restartQuiz() {
    startQuiz();
}

// Form Handling
document.getElementById('volunteer-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="flex items-center justify-center gap-2">Sending... <i data-lucide="loader-2" class="h-5 w-5 animate-spin"></i></span>';
    lucide.createIcons();
    
    // Simulate API call
    setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        lucide.createIcons();
        
        // Show success message
        const successMsg = document.getElementById('volunteer-success');
        successMsg.classList.remove('hidden');
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMsg.classList.add('hidden');
        }, 5000);
    }, 1500);
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Simulate API call
    setTimeout(() => {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        // Show success message
        const successMsg = document.getElementById('contact-success');
        successMsg.classList.remove('hidden');
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMsg.classList.add('hidden');
        }, 5000);
    }, 1500);
});

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('section h2, .grid > div');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

// Accessibility: Close mobile menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    }
});