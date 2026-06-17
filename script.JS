document.addEventListener("DOMContentLoaded", () => {
    
    // === CONTROLES DE ACESSIBILIDADE ===
    let currentFontSize = 100; // Porcentagem do tamanho da fonte

    // Aumento de Fonte
    document.getElementById("btn-font-increase").addEventListener("click", () => {
        currentFontSize += 10;
        document.body.style.fontSize = currentFontSize + "%";
    });

    // Diminuição de Fonte
    document.getElementById("btn-font-decrease").addEventListener("click", () => {
        if (currentFontSize > 80) {
            currentFontSize -= 10;
            document.body.style.fontSize = currentFontSize + "%";
        }
    });

    // Ajustar Claridade (Toggle Escuro / Claro)
    document.getElementById("btn-contrast").addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    // Alternar Modo Daltonismo
    document.getElementById("btn-daltonism").addEventListener("click", () => {
        document.body.classList.toggle("daltonism-mode");
        // Atualiza as cores do gráfico se ele existir para combinar com o modo
        atualizarCoresGrafico();
    });

    // === GERENCIAMENTO DO MODAL ===
    const modal = document.getElementById("agroModal");
    const closeBtn = document.querySelector(".close-btn");
    const modalTitle = document.getElementById("modalTitle");
    const modalBadge = document.getElementById("modalBadge");
    const modalDescription = document.getElementById("modalDescription");

    function abrirModal(titulo, badge, descricao) {
        modalTitle.textContent = titulo;
        modalBadge.textContent = badge;
        modalDescription.textContent = descricao;
        modal.style.display = "flex";
    }

    closeBtn.addEventListener("click", () => modal.style.display = "none");
    window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

    // Ouvintes dos cards
    document.getElementById("card-iot")?.addEventListener("click", () => {
        abrirModal("Tecnologia IoT", "Gestão Hídrica", "Sensores conectados monitoram em tempo real as necessidades exatas das plantas, evitando desperdícios e otimizando o ecossistema.");
    });
    document.getElementById("card-drones")?.addEventListener("click", () => {
        abrirModal("Drones & IA", "Defesa Verde", "Varreduras de imagem aérea identificam infestações localizadas, reduzindo drasticamente a área total que necessita de intervenções biológicas.");
    });
    document.getElementById("card-biotech")?.addEventListener("click", () => {
        abrirModal("Biotecnologia", "Genética", "Cultivos enriquecidos biologicamente resistem melhor às variações extremas do clima sem sobrecarregar o solo.");
    });

    // === CONFIGURAÇÃO DO GRÁFICO (Cenário Sem Sustentabilidade) ===
    const ctx = document.getElementById('impactChart').getContext('2d');
    let impactChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Desmatamento', 'Consumo de Água', 'Degradação do Solo', 'Poluição Química'],
            datasets: [{
                label: 'Nível de Impacto Sem Tecnologia Sustentável (%)',
                data: [85, 95, 78, 90],
                backgroundColor: ['#d81b60', '#880e4f', '#ff4081', '#c2185b'],
                borderColor: 'transparent',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });

    // Função interna para re-ajustar cores do gráfico em caso de acionamento do Daltonismo
    function atualizarCoresGrafico() {
        const isDaltonism = document.body.classList.contains("daltonism-mode");
        impactChart.data.datasets[0].backgroundColor = isDaltonism 
            ? ['#0056b3', '#002f6c', '#ffc107', '#1f77b4'] 
            : ['#d81b60', '#880e4f', '#ff4081', '#c2185b'];
        impactChart.update();
    }
});document.addEventListener("DOMContentLoaded", () => {
    
    // ... (Mantenha aqui os códigos anteriores de aumentar/diminuir fonte e claridade) ...

    // === CONTROLE DE MÚLTIPLOS TIPOS DE DALTONISMO ===
    const selectDaltonism = document.getElementById("select-daltonism");

    selectDaltonism.addEventListener("change", (e) => {
        const modoSelecionado = e.target.value;

        // Limpa todas as classes de daltonismo instaladas no body
        document.body.classList.remove("protanopia", "deuteranopia", "tritanopia", "achromatopsia");

        // Aplica a classe correspondente (exceto se for 'normal')
        if (modoSelecionado !== "normal") {
            document.body.classList.add(modoSelecionado);
        }

        // Atualiza dinamicamente as cores das barras do gráfico de impacto
        atualizarGraficoDaltonismo(modoSelecionado);
    });

    // === CONFIGURAÇÃO DO GRÁFICO DE IMPACTO ===
    const ctx = document.getElementById('impactChart').getContext('2d');
    let impactChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Desmatamento', 'Consumo de Água', 'Degradação do Solo', 'Poluição Química'],
            datasets: [{
                label: 'Nível de Impacto Sem Tecnologia Sustentável (%)',
                data: [85, 95, 78, 90],
                backgroundColor: ['#d81b60', '#880e4f', '#ff4081', '#c2185b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });

    // Função para adaptar as cores do gráfico para cada deficiência visual
    function atualizarGraficoDaltonismo(tipo) {
        let novasCores = ['#d81b60', '#880e4f', '#ff4081', '#c2185b']; // Padrão Rosa

        if (tipo === 'protanopia') {
            novasCores = ['#0056b3', '#002b66', '#3399ff', '#004085'];
        } else if (tipo === 'deuteranopia') {
            novasCores = ['#004085', '#002045', '#ffc107', '#d39e00'];
        } else if (tipo === 'tritanopia') {
            novasCores = ['#c2185b', '#560027', '#00838f', '#005662'];
        } else if (tipo === 'achromatopsia') {
            novasCores = ['#424242', '#212121', '#616161', '#111111'];
        }

        impactChart.data.datasets[0].backgroundColor = novasCores;
        impactChart.update();
    }
});document.addEventListener("DOMContentLoaded", () => {
    
    // === CONTROLES DE ACESSIBILIDADE DE FONTE ===
    let currentFontSize = 100; // Define o tamanho inicial em 100%

    const btnIncrease = document.getElementById("btn-font-increase");
    const btnDecrease = document.getElementById("btn-font-decrease");

    // Função para aplicar o tamanho da fonte com segurança
    function aplicarTamanhoFonte() {
        // Altera o tamanho da fonte direto no elemento HTML principal
        document.documentElement.style.fontSize = currentFontSize + "%";
    }

    // Aumento de Fonte (Limite máximo de 150% para não quebrar o layout)
    if (btnIncrease) {
        btnIncrease.addEventListener("click", () => {
            if (currentFontSize < 150) {
                currentFontSize += 10;
                aplicarTamanhoFonte();
            }
        });
    }

    // Diminuição de Fonte (Limite mínimo de 80%)
    if (btnDecrease) {
        btnDecrease.addEventListener("click", () => {
            if (currentFontSize > 80) {
                currentFontSize -= 10;
                aplicarTamanhoFonte();
            }
        });
    }

    // ... (Mantenha o restante dos seus códigos de daltonismo, claridade e gráfico abaixo) ...
});