/* ==========================================================================
   EFEITO DE NÚMEROS SUBIREM SOZINHOS NA HERO
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const numberElements = document.querySelectorAll(".numbers h3");

    const animateNumber = (el) => {
        const fullText = el.innerText.trim();
        const targetNumber = parseInt(fullText.replace(/\D/g, ""), 10);
        if (isNaN(targetNumber)) return;

        const duration = 1500;
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const timer = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const currentNumber = Math.floor(easeProgress * targetNumber);

            el.innerText = fullText.replace(/\d+/, currentNumber);

            if (frame >= totalFrames) {
                el.innerText = fullText;
                clearInterval(timer);
            }
        }, frameRate);
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    numberElements.forEach((el) => observer.observe(el));
});

/* ==========================================================================
   DEVPATH AI — MODAL INTERATIVO (Motor de Recomendação)
   ========================================================================== */
(function () {
    "use strict";

    const STEP_ORDER = ["intro", "q1", "q2", "q3", "q4", "q5", "q6", "analise", "resultado"];
    const QUESTION_STEPS = ["q1", "q2", "q3", "q4", "q5", "q6"];

    const ANALYSIS_LOG = [
        "Lendo sua rotina e disponibilidade...",
        "Cruzando interesses com o mercado atual...",
        "Calculando compatibilidade por trilha...",
        "Montando seu plano mês a mês...",
        "Selecionando recursos DevClub pra você..."
    ];

    const TRILHAS = {
        frontend: {
            nome: "Front-end",
            salario: "R$ 2.800 – R$ 5.200",
            recursos: [
                { nome: "Trilha de Front-end DevClub", desc: "HTML, CSS e JavaScript do zero até projetos reais." },
                { nome: "Imersão em React", desc: "Componentização e interfaces modernas na prática." },
                { nome: "Comunidade DevClub", desc: "Mentoria em grupo e revisão de projetos com outros alunos." }
            ],
            meses: [
                { titulo: "Fundamentos da web", texto: "HTML semântico, CSS (flexbox e grid) e lógica de programação em JavaScript." },
                { titulo: "JavaScript na prática", texto: "Manipulação de DOM, eventos, requisições a APIs e projetos interativos." },
                { titulo: "Framework moderno", texto: "React: componentes, estado, props e roteamento de páginas." },
                { titulo: "Portfólio e projetos reais", texto: "2-3 projetos completos hospedados, com foco em responsividade e UX." },
                { titulo: "Preparação para vagas", texto: "Ajuste de currículo, GitHub organizado e simulações de entrevista técnica." },
                { titulo: "Aplicação ativa", texto: "Candidaturas diárias, testes técnicos e refinamento contínuo do portfólio." }
            ]
        },
        backend: {
            nome: "Back-end",
            salario: "R$ 3.200 – R$ 6.000",
            recursos: [
                { nome: "Trilha de Back-end DevClub", desc: "Lógica, banco de dados e APIs do zero." },
                { nome: "Imersão em Node.js", desc: "Construção de APIs REST e integração com bancos de dados." },
                { nome: "Comunidade DevClub", desc: "Mentoria em grupo e revisão de código com outros alunos." }
            ],
            meses: [
                { titulo: "Lógica e fundamentos", texto: "Lógica de programação, estrutura de dados básica e uma linguagem back-end." },
                { titulo: "Banco de dados", texto: "Modelagem relacional, SQL e primeiras integrações com uma aplicação." },
                { titulo: "APIs e servidores", texto: "Construção de APIs REST, autenticação e boas práticas de arquitetura." },
                { titulo: "Projetos com integração real", texto: "2-3 projetos com banco de dados, deploy em nuvem e versionamento." },
                { titulo: "Preparação para vagas", texto: "Currículo técnico, GitHub organizado e simulações de entrevista." },
                { titulo: "Aplicação ativa", texto: "Candidaturas diárias, testes técnicos e aprofundamento em pontos fracos." }
            ]
        },
        fullstack: {
            nome: "Full Stack",
            salario: "R$ 3.500 – R$ 6.800",
            recursos: [
                { nome: "Trilha Full Stack DevClub", desc: "Front-end e back-end integrados em um único caminho." },
                { nome: "Imersão em projetos ponta a ponta", desc: "Do banco de dados à interface, um produto completo." },
                { nome: "Comunidade DevClub", desc: "Mentoria em grupo e revisão de projetos com outros alunos." }
            ],
            meses: [
                { titulo: "Fundamentos gerais", texto: "Lógica de programação, HTML/CSS e uma linguagem back-end em paralelo." },
                { titulo: "Front-end aplicado", texto: "JavaScript, manipulação de DOM e um framework como React." },
                { titulo: "Back-end aplicado", texto: "APIs REST, banco de dados e autenticação de usuários." },
                { titulo: "Produto ponta a ponta", texto: "Um projeto completo: interface, API e banco de dados integrados." },
                { titulo: "Portfólio e refino", texto: "2-3 projetos publicados, com deploy e documentação clara." },
                { titulo: "Preparação e aplicação", texto: "Currículo, simulações de entrevista e candidaturas ativas." }
            ]
        },
        dados: {
            nome: "Análise de Dados",
            salario: "R$ 3.000 – R$ 6.200",
            recursos: [
                { nome: "Trilha de Análise de Dados DevClub", desc: "Estatística aplicada, SQL e visualização de dados." },
                { nome: "Imersão em Python + Power BI", desc: "Análise, tratamento e dashboards de dados na prática." },
                { nome: "Comunidade DevClub", desc: "Mentoria em grupo e troca de projetos com outros alunos." }
            ],
            meses: [
                { titulo: "Fundamentos de dados", texto: "Lógica de programação, Python básico e estatística aplicada." },
                { titulo: "Consulta e organização", texto: "SQL, modelagem de dados e limpeza de bases reais." },
                { titulo: "Análise e visualização", texto: "Python (pandas) e Power BI para apresentar resultados." },
                { titulo: "Projetos com dados reais", texto: "2-3 estudos de caso com bases públicas, do tratamento à apresentação." },
                { titulo: "Preparação para vagas", texto: "Portfólio de análises, GitHub organizado e simulações de entrevista." },
                { titulo: "Aplicação ativa", texto: "Candidaturas diárias e aprofundamento em SQL e estatística." }
            ]
        },
        mobile: {
            nome: "Mobile",
            salario: "R$ 3.200 – R$ 6.500",
            recursos: [
                { nome: "Trilha Mobile DevClub", desc: "React Native do zero até a publicação nas lojas." },
                { nome: "Imersão em React", desc: "Base sólida em componentes e estado, fundamento do React Native." },
                { nome: "Comunidade DevClub", desc: "Mentoria em grupo e revisão de projetos com outros alunos." }
            ],
            meses: [
                { titulo: "Fundamentos da web", texto: "Lógica de programação, JavaScript e conceitos de componentização." },
                { titulo: "React", texto: "Componentes, estado, props — base direta para o React Native." },
                { titulo: "React Native", texto: "Construção de telas, navegação e integração com APIs em apps nativos." },
                { titulo: "Recursos nativos", texto: "Câmera, notificações, armazenamento local e performance do app." },
                { titulo: "Projeto publicável", texto: "Um app completo, publicado nas lojas iOS/Android como portfólio." },
                { titulo: "Preparação e aplicação", texto: "Currículo, GitHub organizado e candidaturas ativas." }
            ]
        }
    };

    const state = {
        stepIndex: 0,
        answers: {}
    };

    const modal = document.getElementById("dp-modal");
    const openBtn = document.getElementById("dp-open-trigger") || document.querySelector('[data-action="open-quiz"]');
    const closeBtn = document.getElementById("dp-modal-close");
    const backBtn = document.getElementById("dp-nav-back");
    const navWrap = document.querySelector(".dp-modal__nav");
    const progressWrap = document.getElementById("dp-progress");
    const progressFill = document.getElementById("dp-progress-fill");
    const progressCurrent = document.getElementById("dp-progress-current");
    const progressTotal = document.getElementById("dp-progress-total");

    if (progressTotal) progressTotal.textContent = QUESTION_STEPS.length;

    function openModal(e) {
        if (e) e.preventDefault();
        if (!modal) return;
        state.stepIndex = 0;
        state.answers = {};
        modal.classList.add("is-active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        renderStep();
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove("is-active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function goToStep(index) {
        state.stepIndex = index;
        renderStep();
    }

    function goNext() {
        if (state.stepIndex < STEP_ORDER.length - 1) {
            goToStep(state.stepIndex + 1);
        }
    }

    function goBack() {
        if (state.stepIndex > 0) {
            goToStep(state.stepIndex - 1);
        }
    }

    function renderStep() {
        const currentKey = STEP_ORDER[state.stepIndex];

        document.querySelectorAll(".dp-step").forEach((el) => {
            el.classList.toggle("is-active", el.dataset.step === currentKey);
        });

        const qIndex = QUESTION_STEPS.indexOf(currentKey);
        if (qIndex >= 0) {
            if (progressWrap) progressWrap.classList.remove("is-hidden");
            const pct = (qIndex + 1) / QUESTION_STEPS.length;
            const x = 10 + pct * 780;
            if (progressFill) progressFill.setAttribute("d", `M 10 20 H ${x}`);
            if (progressCurrent) progressCurrent.textContent = qIndex + 1;
        } else if (currentKey === "intro") {
            if (progressWrap) progressWrap.classList.add("is-hidden");
        } else {
            if (progressWrap) progressWrap.classList.remove("is-hidden");
            if (progressFill) progressFill.setAttribute("d", "M 10 20 H 790");
            if (progressCurrent) progressCurrent.textContent = QUESTION_STEPS.length;
        }

        const hideNav = ["intro", "analise", "resultado"].includes(currentKey);
        if (navWrap) navWrap.classList.toggle("is-hidden", hideNav);

        if (currentKey === "analise") runAnalysis();
        if (currentKey === "resultado") renderResult();
    }

    document.querySelectorAll(".dp-options").forEach((group) => {
        const question = group.dataset.question;
        group.querySelectorAll(".dp-option").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.answers[question] = btn.dataset.value;
                group.querySelectorAll(".dp-option").forEach((b) => b.classList.remove("is-selected"));
                btn.classList.add("is-selected");
                setTimeout(goNext, 220);
            });
        });
    });

    document.querySelectorAll('[data-action="start-quiz"]').forEach((btn) => {
        btn.addEventListener("click", goNext);
    });

    function runAnalysis() {
        const logEl = document.getElementById("dp-analysis-log");
        const ring = document.getElementById("dp-analysis-ring");
        if (!logEl || !ring) return;

        logEl.innerHTML = "";
        ring.style.strokeDashoffset = "327";

        ANALYSIS_LOG.forEach((msg, i) => {
            setTimeout(() => {
                const li = document.createElement("li");
                li.textContent = msg;
                logEl.appendChild(li);
                void li.offsetWidth;
                requestAnimationFrame(() => li.classList.add("is-done"));
                const progressRatio = (i + 1) / ANALYSIS_LOG.length;
                ring.style.strokeDashoffset = String(327 - 327 * progressRatio);
            }, i * 550);
        });

        setTimeout(goNext, ANALYSIS_LOG.length * 550 + 500);
    }

    function computeRecommendation(answers) {
        const scores = { frontend: 0, backend: 0, fullstack: 0, dados: 0, mobile: 0 };

        switch (answers.interesse) {
            case "frontend": scores.frontend += 40; scores.fullstack += 12; break;
            case "backend": scores.backend += 40; scores.fullstack += 12; break;
            case "dados": scores.dados += 40; scores.backend += 14; break;
            case "fullstack": scores.fullstack += 38; scores.frontend += 14; scores.backend += 14; break;
            case "mobile": scores.mobile += 40; scores.frontend += 14; break;
        }

        switch (answers.experiencia) {
            case "basico": scores.frontend += 15; scores.mobile += 6; break;
            case "alguma-linguagem": scores.backend += 14; scores.fullstack += 10; break;
            case "tecnica-outra-area": scores.dados += 16; scores.backend += 8; break;
            case "nenhuma": scores.fullstack += 4; break;
        }

        switch (answers.objetivo) {
            case "trocar-rapido": scores.frontend += 10; break;
            case "estabilidade": scores.backend += 10; break;
            case "empreender": scores.fullstack += 14; break;
            case "explorar": scores.fullstack += 8; break;
        }

        if (answers.trabalhoAtual === "tech-nao-dev") { scores.backend += 8; scores.dados += 8; }
        if (answers.trabalhoAtual === "ja-programo" && answers.interesse) { scores[answers.interesse] += 10; }

        const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
        const [topKey, topScore] = ranked[0];
        const secondScore = ranked[1][1];

        const tempoBonus = { baixo: 0, medio: 4, alto: 8, intenso: 11 }[answers.tempoEstudo] || 0;
        const expBonus = { nenhuma: 0, basico: 4, "alguma-linguagem": 8, "tecnica-outra-area": 6 }[answers.experiencia] || 0;
        const gap = Math.max(0, topScore - secondScore);

        let compat = 64 + tempoBonus + expBonus + Math.round(gap * 0.5);
        compat = Math.max(65, Math.min(97, compat));

        return { trilhaKey: topKey, compat };
    }

    function buildReasons(answers, trilhaKey) {
        const reasons = [];
        const trilhaNome = TRILHAS[trilhaKey].nome;

        const interesseTextos = {
            frontend: "você se identificou com criar interfaces e experiências visuais",
            backend: "você se identificou com resolver lógica e construir o que roda por trás do sistema",
            dados: "você se identificou com trabalhar com dados e números",
            fullstack: "você não quer se limitar a uma única frente e prefere ver o produto por inteiro",
            mobile: "você se identificou com criar aplicativos que rodam direto no celular das pessoas"
        };
        reasons.push(`Na sua resposta sobre afinidade, ${interesseTextos[answers.interesse] || "seu interesse apontou para essa direção"}, o que combina diretamente com ${trilhaNome}.`);

        const experienciaTextos = {
            nenhuma: "Você está começando do zero, então o plano abaixo parte dos fundamentos sem pular etapas.",
            basico: "Você já tem uma base em HTML/CSS, o que acelera a entrada nessa trilha.",
            "alguma-linguagem": "Sua experiência prévia com programação te dá uma vantagem real pra avançar mais rápido.",
            "tecnica-outra-area": "Seu background técnico de outra área é um diferencial forte pra essa trilha."
        };
        reasons.push(experienciaTextos[answers.experiencia] || "Seu nível de experiência atual foi levado em conta no ritmo do plano.");

        return reasons;
    }

    function buildRoadmap(trilhaKey, prazo) {
        const meses = TRILHAS[trilhaKey].meses;
        let totalMeses = 6;
        if (prazo === "3") totalMeses = 3;
        else if (prazo === "6") totalMeses = 6;
        else if (prazo === "12") totalMeses = 6;
        else totalMeses = 6;

        if (totalMeses === 3) {
            const condensado = [];
            for (let i = 0; i < meses.length; i += 2) {
                const a = meses[i];
                const b = meses[i + 1];
                condensado.push({
                    titulo: `${a.titulo} + ${b ? b.titulo : ""}`.replace(/\+\s*$/, "").trim(),
                    texto: b ? `${a.texto} Em seguida: ${b.texto}` : a.texto
                });
            }
            return condensado;
        }
        return meses;
    }

    function renderResult() {
        const answers = state.answers;
        const { trilhaKey, compat } = computeRecommendation(answers);
        const trilha = TRILHAS[trilhaKey];

        const trEl = document.getElementById("dp-result-trilha");
        const cpEl = document.getElementById("dp-result-compat");
        if (trEl) trEl.textContent = trilha.nome;
        if (cpEl) cpEl.textContent = `${compat}%`;

        const reasonsEl = document.getElementById("dp-result-reasons");
        if (reasonsEl) {
            reasonsEl.innerHTML = "";
            buildReasons(answers, trilhaKey).forEach((texto) => {
                const li = document.createElement("li");
                li.textContent = texto;
                reasonsEl.appendChild(li);
            });
        }

        const roadmapEl = document.getElementById("dp-result-roadmap");
        if (roadmapEl) {
            roadmapEl.innerHTML = "";
            buildRoadmap(trilhaKey, answers.prazo).forEach((mes) => {
                const li = document.createElement("li");
                const h4 = document.createElement("h4");
                h4.textContent = mes.titulo;
                const p = document.createElement("p");
                p.textContent = mes.texto;
                li.appendChild(h4);
                li.appendChild(p);
                roadmapEl.appendChild(li);
            });
        }

        const resourcesEl = document.getElementById("dp-result-resources");
        if (resourcesEl) {
            resourcesEl.innerHTML = "";
            trilha.recursos.forEach((r) => {
                const card = document.createElement("div");
                card.className = "dp-resource";
                card.innerHTML = `
                    <div class="dp-resource__icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12M9 3v12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                    </div>
                    <div>
                      <p class="dp-resource__name">${r.nome}</p>
                      <p class="dp-resource__desc">${r.desc}</p>
                    </div>`;
                resourcesEl.appendChild(card);
            });
        }

        const salaryEl = document.getElementById("dp-result-salary");
        if (salaryEl) salaryEl.textContent = trilha.salario;
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backBtn) backBtn.addEventListener("click", goBack);

    const ctaFinalLink = document.getElementById("dp-cta-final");
    if (ctaFinalLink) ctaFinalLink.addEventListener("click", closeModal);

    const restartBtn = document.getElementById("dp-restart");
    if (restartBtn) {
        restartBtn.addEventListener("click", () => {
            state.answers = {};
            document.querySelectorAll(".dp-option.is-selected").forEach((b) => b.classList.remove("is-selected"));
            goToStep(0);
        });
    }

    if (modal) {
        modal.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeModal();
        });
    }

})();

/* ==========================================================================
   CURSOR CUSTOMIZADO
   ========================================================================== */
const customCursor = document.querySelector('.custom-cursor');
if (customCursor) {
    window.addEventListener('mousemove', (e) => {
        customCursor.style.left = `${e.clientX}px`;
        customCursor.style.top = `${e.clientY}px`;
    });

    // Delegação de evento no document (em vez de fixar o listener em cada
    // a/button/li no carregamento): assim os itens que o quiz cria depois
    // (resultado, roadmap, recursos) também acionam o hover do cursor.
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, li')) {
            document.body.classList.add('cursor-hover');
        }
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest('a, button, li')) {
            document.body.classList.remove('cursor-hover');
        }
    });
}

/* ==========================================================================
   ACORDEÃO DO FAQ
   ========================================================================== */
document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = btn.nextElementSibling;
        if (!item || !answer) return;

        const isOpen = answer.classList.contains('open');

        // Fecha os outros itens abertos (comportamento de acordeão)
        document.querySelectorAll('.faq-answer.open').forEach((otherAnswer) => {
            if (otherAnswer !== answer) {
                otherAnswer.classList.remove('open');
                otherAnswer.previousElementSibling.classList.remove('active');
            }
        });

        answer.classList.toggle('open', !isOpen);
        btn.classList.toggle('active', !isOpen);
    });
});

/* ==========================================================================
   MENU MOBILE (hambúrguer)
   ========================================================================== */
const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('nav-toggle');

if (navbar && navToggle) {
    const closeMenu = () => {
        navbar.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    const openMenu = () => {
        navbar.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };

    navToggle.addEventListener('click', () => {
        const isOpen = navbar.classList.contains('is-open');
        isOpen ? closeMenu() : openMenu();
    });

    // Fecha o menu ao clicar em qualquer link (Home, Sobre, Login, etc.)
    navbar.querySelectorAll('.nav-links a, .nav-actions a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // Se a tela crescer de volta pro desktop com o menu aberto, fecha ele
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) closeMenu();
    });
}

/* ==========================================================================
   BARRA DE PROGRESSO DO SCROLL
   ========================================================================== */
const scrollProgressBar = document.querySelector('.scroll-progress');
if (scrollProgressBar) {
    const updateScrollProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgressBar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
}

/* ==========================================================================
   "O MERCADO PAGA BEM" — BARRAS CRESCENDO + NÚMEROS SUBINDO (estilo cronômetro)
   ========================================================================== */
document.querySelectorAll('.salary-card').forEach((card) => {
    const animateValue = (el, duration) => {
        const match = el.textContent.match(/R\$\s*([\d.,]+)/);
        if (!match) return;

        const target = parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
        if (isNaN(target)) return;

        const suffix = el.textContent.slice(match.index + match[0].length); // ex: " ($27.000)"
        const frameRate = 1000 / 60;
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const timer = setInterval(() => {
            frame++;
            const progress = Math.min(frame / totalFrames, 1);
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const current = easeProgress * target;

            const formatted = current.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
            el.textContent = `R$ ${formatted}${suffix}`;

            if (frame >= totalFrames) {
                clearInterval(timer);
            }
        }, frameRate);
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                card.classList.add('in-view'); // aciona o crescimento das barras (CSS)
                card.querySelectorAll('.salary-value').forEach((el) => animateValue(el, 1200));
                obs.unobserve(card);
            }
        });
    }, { threshold: 0.4 });

    observer.observe(card);
});

/* ==========================================================================
   "DEVCLUB COMPLETO" — revelação em cascata, contador e mockup com
   inclinação 3D + brilho seguindo o cursor
   ========================================================================== */
(() => {
    const benefitsList = document.querySelector('.unified-benefits');

    // Revela os 8 itens em cascata (um pouco depois do outro) quando a
    // seção entra na tela, em vez de aparecerem todos de uma vez.
    if (benefitsList) {
        const items = benefitsList.querySelectorAll('li');
        items.forEach((li, i) => {
            li.style.setProperty('--reveal-delay', `${i * 0.09}s`);
        });

        const listObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    benefitsList.classList.add('in-view');
                    obs.unobserve(benefitsList);
                }
            });
        }, { threshold: 0.2 });

        listObserver.observe(benefitsList);
    }

    // Sobe os números "248 XP" e "12 AULAS" do zero quando aparecem na tela.
    document.querySelectorAll('.unified-mockup .stat-value').forEach((el) => {
        const target = parseInt(el.textContent.replace(/\D/g, ''), 10);
        if (isNaN(target)) return;

        const statObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const duration = 1200;
                const frameRate = 1000 / 60;
                const totalFrames = Math.round(duration / frameRate);
                let frame = 0;
                const timer = setInterval(() => {
                    frame++;
                    const progress = Math.min(frame / totalFrames, 1);
                    const eased = 1 - (1 - progress) * (1 - progress);
                    el.textContent = Math.round(eased * target);
                    if (frame >= totalFrames) clearInterval(timer);
                }, frameRate);
                obs.unobserve(el);
            });
        }, { threshold: 0.4 });

        statObserver.observe(el);
    });

    // Inclinação 3D + brilho seguindo o cursor no mockup da plataforma.
    const mockup = document.querySelector('.unified-mockup');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (mockup && !reduceMotion) {
        const MAX_TILT = 6; // graus

        mockup.addEventListener('mousemove', (e) => {
            const rect = mockup.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width; // 0 a 1
            const y = (e.clientY - rect.top) / rect.height; // 0 a 1

            const rotateY = (x - 0.5) * MAX_TILT * 2;
            const rotateX = (0.5 - y) * MAX_TILT * 2;

            mockup.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            mockup.style.setProperty('--glare-x', `${x * 100}%`);
            mockup.style.setProperty('--glare-y', `${y * 100}%`);
        });

        mockup.addEventListener('mouseleave', () => {
            mockup.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }
})();

/* ==========================================================================
   PARTÍCULAS DE FUNDO
   ========================================================================== */
const particlesContainer = document.getElementById('particles');
if (particlesContainer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const PARTICLE_COUNT = 40;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle = document.createElement('span');
        particle.className = 'particle' + (Math.random() < 0.5 ? ' is-purple' : '');

        const size = 2 + Math.random() * 3; // entre 2px e 5px
        const duration = 12 + Math.random() * 18; // entre 12s e 30s
        const delay = Math.random() * 20; // início espalhado, sem "onda" inicial
        const drift = (Math.random() * 60 - 30).toFixed(0) + 'px'; // leve deriva lateral
        const opacity = (0.25 + Math.random() * 0.35).toFixed(2);

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `-${delay}s`;
        particle.style.setProperty('--particle-drift', drift);
        particle.style.setProperty('--particle-opacity', opacity);

        particlesContainer.appendChild(particle);
    }
}