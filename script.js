// ==========================================================================
// 1. GESTÃO DE DADOS (Conteúdo Renderizado Dinamicamente)
// ==========================================================================

const pilaresDados = [
    { titulo: "Uso Consciente da Água", descricao: "Implementação de irrigação gota a gota e sistemas de captação de água da chuva para reduzir o desperdício." },
    { titulo: "Energia Renovável", descricao: "Uso de matrizes solares e biomassa para alimentar as operações agrícolas com pegada zero de carbono." },
    { titulo: "Preservação do Solo", descricao: "Rotação de culturas e plantio direto que evitam a erosão e mantêm os nutrientes naturais da terra." }
];

const tecnologiasDados = [
    { titulo: "Drones de Monitoramento", desc: "Mapeamento térmico e de saúde da plantação para aplicação cirúrgica de recursos." },
    { titulo: "Tratores Autônomos", desc: "Otimização de rotas que reduz drasticamente o consumo de combustível fóssil." },
    { titulo: "Sensores IoT de Solo", desc: "Análise em tempo real da umidade e acidez, evitando desperdício de insumos." }
];

const faqDados = [
    { pergunta: "O que é agricultura sustentável?", resposta: "É um modelo de produção que atende às necessidades alimentares atuais sem comprometer a capacidade das próximas gerações de suprirem as suas próprias necessidades." },
    { pergunta: "Como a tecnologia ajuda o meio ambiente?", resposta: "Evitando o desperdício. Com dados precisos, o produtor aplica a quantidade exata de água e insumos necessários, protegendo os ecossistemas ao redor." }
];

// Renderizador de Elementos
function renderizarConteudo() {
    // 1. Renderiza Pilares
    const pilaresContainer = document.getElementById('pilares-container');
    if (pilaresContainer) {
        pilaresContainer.innerHTML = pilaresDados.map(pilar => `
            <article class="card">
                <h3>${pilar.titulo}</h3>
                <p>${pilar.descricao}</p>
            </article>
        `).join('');
    }

    // 2. Renderiza Carrossel
    const carrosselTrack = document.getElementById('carousel-track');
    if (carrosselTrack) {
        carrosselTrack.innerHTML = tecnologiasDados.map(tec => `
            <li class="carousel-slide">
                <h3>${tec.titulo}</h3>
                <p>${tec.desc}</p>
            </li>
        `).join('');
    }

    // 3. Renderiza FAQ (Acordeão)
    const faqContainer = document.getElementById('faq-container');
    if (faqContainer) {
        faqContainer.innerHTML = faqDados.map((item, index) => `
            <div class="accordion-item">
                <button class="accordion-trigger" aria-expanded="false" aria-controls="faq-answer-${index}">
                    ${item.pergunta}
                    <span class="icon" aria-hidden="true">+</span>
                </button>
                <div id="faq-answer-${index}" class="accordion-content">
                    <p>${item.resposta}</p>
                </div>
            </div>
        `).join('');
    }
}

// ==========================================================================
// 2. ACESSIBILIDADE (Controle de Fonte e Alto Contraste)
// ==========================================================================

let tamanhoFonteAtual = 100;

function inicializarAcessibilidade() {
    const btnContrast = document.getElementById('btn-contrast');
    const btnIncrease = document.getElementById('btn-font-increase');
    const btnDecrease = document.getElementById('btn-font-decrease');

    // Alternar Alto Contraste
    btnContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });

    // Controle de Tamanho de Fonte
    btnIncrease.addEventListener('click', () => {
        if (tamanhoFonteAtual < 140) {
            tamanhoFonteAtual += 10;
            document.documentElement.style.setProperty('--base-font-size', `${tamanhoFonteAtual}%`);
        }
    });

    btnDecrease.addEventListener('click', () => {
        if (tamanhoFonteAtual > 90) {
            tamanhoFonteAtual -= 10;
            document.documentElement.style.setProperty('--base-font-size', `${tamanhoFonteAtual}%`);
        }
    });
}

// ==========================================================================
// 3. COMPONENTES (Carrossel e Acordeão Interativos)
// ==========================================================================

function inicializarCarrossel() {
    const track = document.getElementById('carousel-track');
    const prevBtn = document.querySelector('.btn-prev');
    const nextBtn = document.querySelector('.btn-next');
    if (!track) return;

    let indexAtual = 0;
    const slides = Array.from(track.children);

    function moverParaSlide(index) {
        track.style.transform = `translateX(-${index * 100}%)`;
        indexAtual = index;
    }

    nextBtn.addEventListener('click', () => {
        if (indexAtual < slides.length - 1) {
            moverParaSlide(indexAtual + 1);
        } else {
            moverParaSlide(0); // Volta pro início
        }
    });

    prevBtn.addEventListener('click', () => {
        if (indexAtual > 0) {
            moverParaSlide(indexAtual - 1);
        } else {
            moverParaSlide(slides.length - 1); // Vai pro final
        }
    });
}

function inicializarAcordeon() {
    const triggers = document.querySelectorAll('.accordion-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content = trigger.nextElementSibling;
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

            // Fecha todos os outros (Opcional UX)
            document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = null);
            document.querySelectorAll('.accordion-trigger').forEach(t => {
                t.setAttribute('aria-expanded', 'false');
                t.querySelector('.icon').textContent = '+';
            });

            // Gerencia o estado do clicado
            if (!isExpanded) {
                trigger.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + "px";
                trigger.querySelector('.icon').textContent = '−';
            }
        });
    });
}

// ==========================================================================
// 4. ANIMAÇÕES (Scroll Reveal)
// ==========================================================================

function inicializarScrollReveal() {
    const elementosParaRevelar = document.querySelectorAll('.reveal');

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elementosParaRevelar.forEach(el => observador.observe(el));
}

// Inicialização Global assim que a página carregar
document.addEventListener('DOMContentLoaded', () => {
    renderizarConteudo();
    inicializarAcessibilidade();
    inicializarCarrossel();
    inicializarAcordeon();
    inicializarScrollReveal();
});