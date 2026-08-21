// Dados dos setores do estádio
const setoresData = {
    social: {
        titulo: 'Setor Social',
        descricao: 'Ótima escolha para quem busca uma experiência confortável e familiar, entrada pelo portão principal de',
        linkCompra: 'https://vasco.eleventickets.com/#!/home',
        imagemPath: 'imagens/setorsocial.png'
    },
    
    arquibancada: {
        titulo: 'Arquibancada',
        descricao: 'O coração da torcida vascaína! Aqui você vive a paixão do futebol com intensidade máxima ao lado da Força Jovem e de toda torcida.',
        linkCompra: 'https://vasco.eleventickets.com/#!/home',
        imagemPath: 'imagens/setorarquibancada.png'
    },
    
    vip: {
        titulo: 'Setor VIP',
        descricao: 'Experiência premium com cadeiras confortáveis, vista panorâmica e serviços exclusivos. Assista ao jogo com todo o conforto que você merece.',
        linkCompra: 'https://vasco.eleventickets.com/#!/home',
        imagemPath: 'imagens/setorvip2.png'
    },
    
    visitante: {
        titulo: 'Setor Visitante',
        descricao: 'Setor exclusivo para torcida adversária com acesso independente, segurança reforçada e estrutura completa para acompanhar a partida.',
        linkCompra: 'https://vasco.eleventickets.com/#!/facialtickets',
        imagemPath: 'imagens/setorvisitante.png'
    }
};

// Função para mostrar informações do setor
function mostrarInfo(setor) {
    const data = setoresData[setor];
    const infoDetalhada = document.getElementById('infoDetalhada');
    const infoConteudo = document.getElementById('infoConteudo');
    
    // Remove classe active de todos os cards
    document.querySelectorAll('.card-setor').forEach(card => {
        card.classList.remove('active');
    });
    
    // Adiciona classe active ao card clicado
    event.currentTarget.classList.add('active');
    
    // Monta o HTML simples
    infoConteudo.innerHTML = `
        <div style="text-align: center;">
            <h2 style="color: black; font-family: 'Montserrat'; font-size: 2.5em; margin-bottom: 30px; font-weight: 700;">
                ${data.titulo}
            </h2>
            
            <img src="${data.imagemPath}" 
                 alt="${data.titulo}" 
                 style="width: 100%; max-width: 600px; height: 400px; object-fit: cover; border: 5px solid black; border-radius: 10px; margin-bottom: 30px;"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            
            <div style="display: none; width: 100%; max-width: 600px; height: 400px; background: #f0f0f0; border: 5px solid black; border-radius: 10px; margin: 0 auto 30px auto; align-items: center; justify-content: center; font-family: 'Montserrat'; color: #999;">
                📸 Adicione sua foto aqui<br><small>${data.imagemPath}</small>
            </div>
            
            <p style="color: black; font-family: 'Montserrat'; font-size: 20px; line-height: 1.8; text-align: justify; max-width: 700px; margin: 0 auto 40px auto; padding: 0 20px;">
                ${data.descricao}
            </p>
            
            <a href="${data.linkCompra}" target="_blank" style="text-decoration: none;">
                <button class="btn-comprar">
                    🎫 Comprar Ingresso
                </button>
            </a>
            
            <button class="btn-comprar" onclick="fecharInfo()" style="margin-left: 20px; background: white; color: black; border: 5px solid black;">
                ✕ Fechar
            </button>
        </div>
    `;
    
    // Mostra a seção de informações
    infoDetalhada.classList.add('active');
    
    // Scroll suave até a seção
    infoDetalhada.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
}

// Função para fechar
function fecharInfo() {
    const infoDetalhada = document.getElementById('infoDetalhada');
    infoDetalhada.classList.remove('active');
    
    document.querySelectorAll('.card-setor').forEach(card => {
        card.classList.remove('active');
    });
    
    document.querySelector('.cards-grid').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });
}

// Fechar com ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        fecharInfo();
    }
});

function toggleEvento(elemento) {
    elemento.classList.toggle('ativo');
}