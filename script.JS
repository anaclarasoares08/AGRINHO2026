// --- 1. Controle de Tamanho de Fonte ---
let tamanhoAtual = 100; // Porcentagem inicial

function alterarFonte(direcao) {
    // Aumenta ou diminui de 10 em 10%
    tamanhoAtual += direcao * 10;
    
    // Limites de segurança (mínimo 70%, máximo 150%)
    if (tamanhoAtual < 70) tamanhoAtual = 70;
    if (tamanhoAtual > 150) tamanhoAtual = 150;
    
    document.body.style.fontSize = tamanhoAtual + '%';
}

// --- 2. Controle de Brilho ---
// Simulamos o brilho adicionando um overlay escuro transparente por cima do site
let opacidadeOverlay = 0; 

function alterarBrilho(valor) {
    // Como queremos diminuir a luz, aumentamos a opacidade do filtro preto
    opacidadeOverlay -= valor; 
    
    // Mantém entre 0 (totalmente brilhante) e 0.7 (mais escuro, sem sumir com o site)
    if (opacidadeOverlay < 0) opacidadeOverlay = 0;
    if (opacidadeOverlay > 0.7) opacidadeOverlay = 0.7;
    
    document.getElementById('brightness-overlay').style.opacity = opacidadeOverlay;
}

// --- 3. Filtros de Daltonismo ---
function mudarDaltonismo() {
    const seletor = document.getElementById('daltonismo-select');
    const classeSelecionada = seletor.value;
    
    // Remove todas as classes antigas de daltonismo do body
    document.body.classList.remove('protanopia', 'deuteranopia', 'tritanopia', 'acromatopsia');
    
    // Se não for o modo normal, adiciona a classe correspondente
    if (classeSelecionada !== 'normal') {
        document.body.classList.add(classeSelecionada);
    }
}

// --- 4. Renderização do Gráfico de Degradação Ambiental ---
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('graficoDegradacao').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Ano 0', 'Ano 5', 'Ano 10', 'Ano 15', 'Ano 20'],
            datasets: [
                {
                    label: 'Degradação do Solo (%)',
                    data: [10, 25, 48, 70, 92],
                    borderColor: '#d65a7f',
                    backgroundColor: 'rgba(214, 90, 127, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Produtividade da Safra Sem Sustentabilidade (%)',
                    data: [100, 90, 75, 50, 20],
                    borderColor: '#5ad68a',
                    backgroundColor: 'rgba(90, 214, 138, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            family: 'Quicksand'
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Porcentagem (%)'
                    }
                }
            }
        }
    });
});