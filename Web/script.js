document.addEventListener("DOMContentLoaded", function() {
    const inputAura = document.querySelector('.search-bar input');
    const tituloPrincipal = document.querySelector('h1');
    const pulseList = document.getElementById('pulse-list');

    // 1. LISTA DE EVENTOS PARA SIMULAÇÃO (Braga e Porto)
    const eventos = [
        "Aumento de tráfego na VCI (Porto).",
        "Sensor de ruído ativo em Braga Central.",
        "Novo evento tecnológico na UMinho.",
        "Qualidade do ar: Excelente no Bom Jesus.",
        "Tesla detetado em modo autónomo no Porto.",
        "Aura detetou manutenção na rede de Braga."
    ];

    // 2. FUNÇÃO PARA ADICIONAR MENSAGENS AUTOMÁTICAS
    function adicionarEvento() {
        const novoItem = document.createElement('li');
        const aleatorio = eventos[Math.floor(Math.random() * eventos.length)];
        
        // Estilo e Animação de entrada
        novoItem.style = "margin-bottom: 10px; border-left: 2px solid #00f2ff; padding-left: 10px; opacity: 0; transform: translateX(-10px); transition: 0.5s;";
        novoItem.innerHTML = `<b>@Nexus_System:</b> ${aleatorio}`;
        
        pulseList.prepend(novoItem); // Adiciona sempre no topo da lista
        
        // Ativar a animação de entrada
        setTimeout(() => {
            novoItem.style.opacity = "1";
            novoItem.style.transform = "translateX(0)";
        }, 100);

        // Manter apenas as últimas 4 mensagens visíveis
        if (pulseList.children.length > 4) {
            pulseList.removeChild(pulseList.lastChild);
        }
    }

    // Iniciar a simulação: Gerar um novo evento a cada 6 segundos
    setInterval(adicionarEvento, 6000);

    // 3. LÓGICA DA AURA (Interação via Teclado)
    inputAura.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const pergunta = inputAura.value.toLowerCase();
            
            if (pergunta.includes('status') || pergunta.includes('sistema')) {
                tituloPrincipal.innerText = "Aura: Todos os sistemas operacionais.";
            } else if (pergunta.includes('braga') || pergunta.includes('porto')) {
                tituloPrincipal.innerText = "Aura: Sensores focados no Eixo Norte.";
            } else if (pergunta.includes('ajuda')) {
                tituloPrincipal.innerText = "Aura: Comandos: Status, Braga, Porto.";
            } else {
                tituloPrincipal.innerText = "Aura: A processar novos fluxos...";
            }

            // Limpar campo após o comando
            inputAura.value = "";
            
            // Efeito visual no título
            tituloPrincipal.style.color = "#00f2ff";
            setTimeout(() => { tituloPrincipal.style.color = "white"; }, 500);
        }
    });
});
