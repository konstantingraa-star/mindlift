// Minder AI Assistant Chat Logic

const minderButton = document.getElementById('minder-button');
const minderModal = document.getElementById('minder-modal');
const minderClose = document.getElementById('minder-close');
const minderInput = document.getElementById('minder-input');
const minderSend = document.getElementById('minder-send');
const minderMessages = document.getElementById('minder-messages');

// Open/Close Modal
minderButton.addEventListener('click', () => {
    minderModal.classList.toggle('open');
});

minderClose.addEventListener('click', () => {
    minderModal.classList.remove('open');
});

// Sample fitness Q&A database
const fitnessAnswers = {
    'training': [
        'Wie oft sollte ich pro Woche trainieren? → Ideal sind 3-5x pro Woche, kombiniert mit Ruhetagen für Regeneration.',
        'Wie lange sollte ein Workout sein? → 45-60 Minuten sind perfekt: 5-10 Min Warm-up, 30-40 Min Haupttraining, 5-10 Min Cool-down.',
        'Krafttraining oder Cardio zuerst? → Starten Sie mit Krafttraining (wenn frischer), dann Cardio. Oder alternierend tägliche Schwerpunkte.'
    ],
    'ernährung': [
        'Wie viel Protein sollte ich essen? → Etwa 1,6-2,2g pro Kilogramm Körpergewicht pro Tag für optimalen Muskelaufbau.',
        'Wann sollte ich vor/nach Training essen? → 2-3h vor Training leichte Mahlzeit; 30-60 Min nach Training Eiweiß + Kohlenhydrate.',
        'Ist Wasser trinken wichtig? → Ja! Mindestens 2-3 Liter täglich, mehr bei intensivem Training. Hydration ist essentiell.'
    ],
    'motivation': [
        'Wie bleibe ich motiviert? → Setze kleine, erreichbare Ziele. Tracke deinen Fortschritt. Finde einen Training-Partner oder Community.',
        'Was, wenn ich keine Lust habe zu trainieren? → Starten Sie mit 10 Minuten. Oft fällt das Weitermachen dann leicht. Routine schlägt Motivation.',
        'Wie handle ich mit Plateaus? → Variiere dein Training. Erhöhe Gewicht, Wiederholungen oder Intensität. Gib nicht auf!'
    ],
    'mental': [
        'Wie reduziere ich Stress durch Sport? → Sport baut Stresshormone ab. Regelmäßiges Training verbessert Schlaf und Stimmung.',
        'Kann Training meine mentale Gesundheit verbessern? → Absolut. Ausdauertraining steigert Endorphine (Glückshormone) & Selbstvertrauen.',
        'Wie wichtig ist Schlaf für Fitness? → Sehr wichtig! 7-9h Schlaf pro Nacht sind essentiell für Muskelregeneration & hormonelles Gleichgewicht.'
    ]
};

// Get response based on keywords
function getMinderResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    // Check for keywords
    for (const [category, answers] of Object.entries(fitnessAnswers)) {
        if (lowerMessage.includes(category) || 
            (category === 'training' && (lowerMessage.includes('training') || lowerMessage.includes('workout') || lowerMessage.includes('übung'))) ||
            (category === 'ernährung' && (lowerMessage.includes('ernährung') || lowerMessage.includes('essen') || lowerMessage.includes('protein'))) ||
            (category === 'motivation' && (lowerMessage.includes('motivation') || lowerMessage.includes('lust') || lowerMessage.includes('plateau'))) ||
            (category === 'mental' && (lowerMessage.includes('stress') || lowerMessage.includes('mental') || lowerMessage.includes('schlaf')))) {
            return answers[Math.floor(Math.random() * answers.length)];
        }
    }

    // Default response
    const defaults = [
        'Das ist eine gute Frage! Frag mich spezifischer zu: Training, Ernährung, Motivation oder Mental Health.',
        'Ich bin hier um dir zu helfen! Stell mir eine Frage zu Fitness, Ernährung, Motivation oder psychischem Wohlbefinden.',
        'Interessante Frage! Versuche, mehr Details zu geben, damit ich dir besser helfen kann.'
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
}

// Send message
function sendMessage() {
    const userText = minderInput.value.trim();
    if (!userText) return;

    // Display user message
    const userMessageEl = document.createElement('div');
    userMessageEl.className = 'minder-message user';
    userMessageEl.innerHTML = `<p>${userText}</p>`;
    minderMessages.appendChild(userMessageEl);

    // Clear input
    minderInput.value = '';

    // Auto-scroll to bottom
    minderMessages.scrollTop = minderMessages.scrollHeight;

    // Simulate bot typing delay
    setTimeout(() => {
        const botResponse = getMinderResponse(userText);
        const botMessageEl = document.createElement('div');
        botMessageEl.className = 'minder-message bot';
        botMessageEl.innerHTML = `<p>${botResponse}</p>`;
        minderMessages.appendChild(botMessageEl);

        // Auto-scroll to bottom
        minderMessages.scrollTop = minderMessages.scrollHeight;
    }, 500);
}

// Send on button click
minderSend.addEventListener('click', sendMessage);

// Send on Enter key
minderInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
