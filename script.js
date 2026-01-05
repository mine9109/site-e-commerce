// script.js - JavaScript principal para todas as páginas

// Banco de dados de produtos
const produtos = [
    {
        id: 1,
        nome: "Smartphone XYZ Pro",
        categoria: "eletronicos",
        preco: 1899.99,
        descricao: "Smartphone com tela de 6.5 polegadas, 128GB de armazenamento, câmera tripla de 48MP e bateria de 5000mAh.",
        descricaoLonga: "O Smartphone XYZ Pro é um dispositivo de alta performance com processador octa-core, 8GB de RAM e 128GB de armazenamento interno expansível. Sua tela Super AMOLED de 6.5 polegadas oferece cores vibrantes e excelente contraste. O sistema de câmera tripla inclui uma lente principal de 48MP, ultra-wide de 12MP e teleobjetiva de 5MP. Com bateria de 5000mAh, ele oferece até 2 dias de uso moderado.",
        imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1592910147752-2d5d452c1c1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Tela": "6.5'' Super AMOLED",
            "Processador": "Octa-core 2.8GHz",
            "RAM": "8GB",
            "Armazenamento": "128GB (expansível)",
            "Câmera Traseira": "48MP + 12MP + 5MP",
            "Câmera Frontal": "32MP",
            "Bateria": "5000mAh",
            "Sistema Operacional": "Android 12"
        },
        estoque: 15,
        destaque: true
    },
    {
        id: 2,
        nome: "Notebook Ultra Slim",
        categoria: "informatica",
        preco: 4299.99,
        descricao: "Notebook ultrafino com processador i7, 16GB de RAM, SSD 512GB e tela Full HD de 15.6 polegadas.",
        descricaoLonga: "Este notebook ultra fino combina performance e portabilidade. Equipado com processador Intel Core i7 de 11ª geração, 16GB de RAM DDR4 e SSD NVMe de 512GB, ele oferece velocidade excepcional para multitarefa e aplicações pesadas. A tela IPS Full HD de 15.6 polegadas com bordas ultrafinas proporciona uma experiência visual imersiva. Com apenas 1.5kg e bateria que dura até 10 horas, é perfeito para profissionais em movimento.",
        imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Processador": "Intel Core i7 11ª geração",
            "RAM": "16GB DDR4",
            "Armazenamento": "SSD 512GB NVMe",
            "Tela": "15.6'' Full HD IPS",
            "Placa de Vídeo": "Intel Iris Xe",
            "Bateria": "Até 10 horas",
            "Peso": "1.5kg",
            "Sistema Operacional": "Windows 11 Pro"
        },
        estoque: 8,
        destaque: true
    },
    {
        id: 3,
        nome: "Fones de Ouvido Bluetooth",
        categoria: "acessorios",
        preco: 299.99,
        descricao: "Fones de ouvido sem fio com cancelamento de ruído ativo, bateria de 30 horas e qualidade de som premium.",
        descricaoLonga: "Experimente a liberdade do áudio sem fio com estes fones de ouvido Bluetooth premium. Com cancelamento de ruído ativo (ANC), eles bloqueiam até 95% dos ruídos externos, permitindo que você se concentre na sua música ou chamadas. A bateria oferece até 30 horas de reprodução com uma única carga, e o carregamento rápido de 15 minutos proporciona 3 horas de uso. Os drivers de 40mm oferecem som rico e detalhado com graves profundos.",
        imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Conexão": "Bluetooth 5.0",
            "Cancelamento de Ruído": "Ativo (ANC)",
            "Bateria": "Até 30 horas",
            "Carregamento Rápido": "15 min = 3 horas",
            "Drivers": "40mm",
            "Microfone": "Integrado com redução de ruído",
            "Peso": "265g",
            "Cores Disponíveis": "Preto, Branco, Azul"
        },
        estoque: 25,
        destaque: true
    },
    {
        id: 4,
        nome: "Console de Videogame Next-Gen",
        categoria: "games",
        preco: 3499.99,
        descricao: "Console de última geração com SSD ultrarrápido, suporte a 4K 120fps e ray tracing em tempo real.",
        descricaoLonga: "O console de videogame next-gen redefine os limites do entretenimento interativo. Equipado com um SSD personalizado ultrarrápido, os tempos de carregamento são praticamente eliminados. Suporte a resolução 4K a 120fps com ray tracing em tempo real cria mundos virtuais com iluminação e reflexos realistas. Compatível com todos os jogos da geração anterior e com uma biblioteca de centenas de títulos disponíveis através do serviço de assinatura.",
        imagem: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1605901309584-818e25960a8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "CPU": "Zen 2 personalizado 8-core",
            "GPU": "RDNA 2 personalizada",
            "Memória": "16GB GDDR6",
            "Armazenamento": "SSD 825GB customizado",
            "Saída de Vídeo": "4K a 120Hz, 8K",
            "Ray Tracing": "Aceleração hardware",
            "Controle": "Incluído (sem fio)",
            "Retrocompatibilidade": "Sim"
        },
        estoque: 5,
        destaque: true
    },
    {
        id: 5,
        nome: "Smartwatch Fitness Pro",
        categoria: "eletronicos",
        preco: 799.99,
        descricao: "Relógio inteligente com monitoramento de saúde, GPS integrado, resistência à água e bateria de 7 dias.",
        descricaoLonga: "O Smartwatch Fitness Pro é seu companheiro ideal para uma vida saudável. Monitora frequência cardíaca 24/7, oxigenação do sangue, sono e stress. Com GPS integrado, registra com precisão suas corridas, caminhadas e ciclismo. Resistente à água até 50 metros, é perfeito para nadar. A bateria dura até 7 dias em uso normal, e a tela AMOLED sempre ativa mostra suas notificações e métricas de saúde com cores vibrantes.",
        imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1579586337278-3f0c5d4d5c6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Tela": "1.4'' AMOLED",
            "Bateria": "Até 7 dias",
            "Resistência à Água": "5 ATM (50m)",
            "Sensores": "FC, Oxigênio no sangue, GPS, Acelerômetro",
            "Conexão": "Bluetooth 5.2, Wi-Fi",
            "Notificações": "Chamadas, mensagens, apps",
            "Modos Esporte": "Mais de 20 modos",
            "Compatibilidade": "Android e iOS"
        },
        estoque: 18,
        destaque: false
    },
    {
        id: 6,
        nome: "Tablet Pro 10.5",
        categoria: "informatica",
        preco: 2299.99,
        descricao: "Tablet com caneta digital incluída, tela 2K, processador de última geração e 256GB de armazenamento.",
        descricaoLonga: "O Tablet Pro 10.5 combina a potência de um laptop com a portabilidade de um tablet. Com tela 2K de 10.5 polegadas e suporte à caneta digital incluída, é perfeito para artistas, estudantes e profissionais criativos. O processador de última geração e 6GB de RAM garantem desempenho fluido mesmo em aplicações pesadas. Com 256GB de armazenamento e teclado opcional (vendido separadamente), transforma-se em uma estação de trabalho completa.",
        imagem: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1561154464-82e9adf32764?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1546054450-2c6f2c5b4c8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Tela": "10.5'' 2K (2560x1600)",
            "Processador": "Octa-core 2.9GHz",
            "RAM": "6GB",
            "Armazenamento": "256GB",
            "Câmera Traseira": "13MP",
            "Câmera Frontal": "8MP",
            "Bateria": "Até 12 horas",
            "Inclui": "Caneta digital"
        },
        estoque: 12,
        destaque: false
    },
    {
        id: 7,
        nome: "Caixa de Som Bluetooth",
        categoria: "acessorios",
        preco: 199.99,
        descricao: "Caixa de som portátil à prova d'água com som stereo, bateria de 24 horas e luzes LED personalizáveis.",
        descricaoLonga: "Leve a festa para qualquer lugar com esta caixa de som Bluetooth à prova d'água. Com drivers stereo de 20W, oferece som potente e claro com graves profundos. Resistente à água IPX7, pode ser submersa até 1 metro por 30 minutos. A bateria de 5200mAh oferece até 24 horas de reprodução contínua. As luzes LED personalizáveis criam o ambiente perfeito para qualquer ocasião. Conecte até 2 dispositivos simultaneamente e use o modo Party para conectar múltiplas caixas.",
        imagem: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Potência": "20W (estéreo)",
            "Bateria": "5200mAh (até 24h)",
            "Resistência à Água": "IPX7 (1m por 30min)",
            "Conexão": "Bluetooth 5.0, entrada AUX",
            "Luzes LED": "Personalizáveis",
            "Modo Party": "Conecta múltiplas caixas",
            "Peso": "800g",
            "Cores Disponíveis": "Preto, Azul, Vermelho"
        },
        estoque: 30,
        destaque: false
    },
    {
        id: 8,
        nome: "Controle sem Fio Pro",
        categoria: "games",
        preco: 249.99,
        descricao: "Controle ergonômico para PC e consoles, com gatilhos adaptáveis, retroalimentação háptica e bateria de 40 horas.",
        descricaoLonga: "Eleve sua experiência de jogo com este controle sem fio profissional. Design ergonômico proporciona conforto mesmo durante longas sessões de jogo. Os gatilhos adaptáveis permitem ajustar a resistência e curso conforme o jogo. A retroalimentação háptica de próxima geração oferece vibrações precisas e imersivas. Com bateria recarregável que dura até 40 horas e conexão Bluetooth de baixa latência, é compatível com PC, consoles e dispositivos móveis.",
        imagem: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        imagensAdicionais: [
            "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1589802829985-817e51171b92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        especificacoes: {
            "Conexão": "Bluetooth, USB-C, Adaptador 2.4GHz",
            "Bateria": "Até 40 horas",
            "Gatilhos": "Adaptáveis (ajustáveis)",
            "Retroalimentação": "Háptica de próxima geração",
            "Botões Traseiros": "4 programáveis",
            "Compatibilidade": "PC, Consoles, Mobile",
            "Material": "Plástico premium com textura",
            "Garantia": "1 ano"
        },
        estoque: 22,
        destaque: false
    }
];

// Sistema de carrinho
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Formatar preço em reais
function formatarPreco(preco) {
    return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Atualizar contador do carrinho
function atualizarContadorCarrinho() {
    const contador = document.getElementById('cart-count');
    if (contador) {
        const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
        contador.textContent = totalItens;
    }
}

// Adicionar produto ao carrinho
function adicionarAoCarrinho(id, quantidade = 1) {
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) {
        alert('Produto não encontrado!');
        return;
    }
    
    // Verificar se o produto já está no carrinho
    const itemExistente = carrinho.find(item => item.id === id);
    
    if (itemExistente) {
        // Atualizar quantidade
        itemExistente.quantidade += quantidade;
    } else {
        // Adicionar novo item
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: quantidade
        });
    }
    
    // Salvar no localStorage
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    
    // Atualizar contador
    atualizarContadorCarrinho();
    
    // Feedback visual
    alert(`${produto.nome} adicionado ao carrinho!`);
    
    // Se estiver na página do carrinho, recarregar os itens
    if (window.location.pathname.includes('carrinho.html')) {
        carregarCarrinho();
    }
}

// Remover produto do carrinho
function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    
    // Salvar no localStorage
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    
    // Atualizar contador
    atualizarContadorCarrinho();
    
    // Recarregar carrinho se estiver na página
    if (window.location.pathname.includes('carrinho.html')) {
        carregarCarrinho();
    }
}

// Atualizar quantidade no carrinho
function atualizarQuantidadeCarrinho(id, quantidade) {
    if (quantidade < 1) {
        removerDoCarrinho(id);
        return;
    }
    
    const item = carrinho.find(item => item.id === id);
    if (item) {
        item.quantidade = quantidade;
        
        // Salvar no localStorage
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        
        // Atualizar contador
        atualizarContadorCarrinho();
        
        // Recarregar carrinho se estiver na página
        if (window.location.pathname.includes('carrinho.html')) {
            carregarCarrinho();
        }
    }
}

// Sistema de modo escuro/claro
function inicializarTema() {
    const temaSalvo = localStorage.getItem('tema') || 'claro';
    const toggleButtons = document.querySelectorAll('.theme-toggle');
    
    // Aplicar tema salvo
    if (temaSalvo === 'escuro') {
        document.body.classList.add('dark-mode');
        toggleButtons.forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) icon.className = 'fas fa-sun';
        });
    }
    
    // Adicionar eventos aos botões de alternância
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            // Atualizar ícone
            const icon = btn.querySelector('i');
            if (icon) {
                if (document.body.classList.contains('dark-mode')) {
                    icon.className = 'fas fa-sun';
                    localStorage.setItem('tema', 'escuro');
                } else {
                    icon.className = 'fas fa-moon';
                    localStorage.setItem('tema', 'claro');
                }
            }
        });
    });
}

// Menu mobile
function inicializarMenuMobile() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('show');
        });
        
        // Fechar menu ao clicar em um link
        const links = mobileMenu.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('show');
            });
        });
    }
}

// Atualizar ano atual no footer
function atualizarAnoAtual() {
    const anoElement = document.getElementById('current-year');
    if (anoElement) {
        anoElement.textContent = new Date().getFullYear();
    }
}

// Renderizar produtos na página inicial
function renderizarProdutosDestaque() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    // Filtrar produtos em destaque
    const produtosDestaque = produtos.filter(p => p.destaque);
    
    // Limitar a 4 produtos
    const produtosParaExibir = produtosDestaque.slice(0, 4);
    
    // Renderizar produtos
    container.innerHTML = produtosParaExibir.map(produto => `
        <div class="product-card">
            <div class="product-image">
                <img src="${produto.imagem}" alt="${produto.nome}">
            </div>
            <div class="product-info">
                <div class="product-category">${produto.categoria}</div>
                <h3 class="product-name">${produto.nome}</h3>
                <p class="product-description">${produto.descricao}</p>
                <div class="product-price">${formatarPreco(produto.preco)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="adicionarAoCarrinho(${produto.id})">
                        <i class="fas fa-shopping-cart"></i> Adicionar
                    </button>
                    <a href="produto-detalhe.html?id=${produto.id}" class="btn btn-secondary">Detalhes</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades comuns
    inicializarTema();
    inicializarMenuMobile();
    atualizarAnoAtual();
    atualizarContadorCarrinho();
    
    // Renderizar produtos em destaque na página inicial
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        renderizarProdutosDestaque();
    }
    
    // Inicializar formulário de contato
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio do formulário
            alert('Mensagem enviada com sucesso! Em um site real, esta informação seria enviada para um servidor.');
            contactForm.reset();
        });
    }
});