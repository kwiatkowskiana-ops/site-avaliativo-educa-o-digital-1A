// --- DADOS DINÂMICOS ---
const HISTORIA_DATA = [
    { title: "Raízes Antigas", content: "A bruxaria remonta a práticas ancestrais de cura e conexão com a natureza." },
    { title: "Perseguição Histórica", content: "O preconceito nasceu de estruturas de poder que temiam o conhecimento popular." },
    { title: "Bruxaria Moderna", content: "Hoje, é reconhecida como religião e filosofia de vida baseada no respeito." }
];

const FAQ_DATA = [
    { q: "O que é intolerância religiosa?", a: "É o ato de discriminar ou perseguir alguém por suas crenças ou falta delas." },
    { q: "Bruxaria é ligada ao mal?", a: "Não. É um caminho espiritual focado no equilíbrio natural e autoconhecimento." }
];

// --- RENDERIZAÇÃO ---
function init() {
    // Renderizar Cards
    const container = document.getElementById('cards-container');
    HISTORIA_DATA.forEach(item => {
        container.innerHTML += `
            <article class="card">
                <h3>${item.title}</h3>
                <p>${item.content}</p>
            </article>
        `;
    });

    // Renderizar FAQ (Acordeão)
    const faqContainer = document.getElementById('accordion-container');
    FAQ_DATA.forEach((item, index) => {
        faqContainer.innerHTML += `
            <div class="accordion-item">
                <button class="accordion-header" onclick="toggleAccordion(${index})">
                    ${item.q}
                </button>
                <div class="accordion-content" id="faq-${index}">
                    <p>${item.a}</p>
                </div>
            </div>
        `;
    });
}

// --- ACESSIBILIDADE: TAMANHO DA FONTE ---
let currentFontSize = 100;
function changeFontSize(action) {
    currentFontSize += (action === 'increase' ? 10 : -10);
    document.documentElement.style.fontSize = `${currentFontSize}%`;
}

// --- ACESSIBILIDADE: ALTO CONTRASTE ---
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

// --- COMPONENTES: ACORDEÃO ---
function toggleAccordion(index) {
    const contents = document.querySelectorAll('.accordion-content');
    contents[index].classList.toggle('active');
}

// --- ANIMAÇÃO DE SCROLL (Intersection Observer) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

// Iniciar app
document.addEventListener('DOMContentLoaded', init);
