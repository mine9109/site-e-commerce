// produto-detalhe.js - Funcionalidades da página de detalhes do produto

// Obter ID do produto da URL
function obterIdProdutoDaURL() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id'));
}

// Renderizar detalhes do produto
function renderizarDetalhesProduto() {
    const id = obterIdProdutoDaURL();
    const produto = produtos.find(p => p.id === id);
    
    const container = document.getElementById('product-detail-content');
    const breadcrumbCategory = document.getElementById('product-category');
    const breadcrumbName = document.getElementById('product-name');
    const relatedContainer = document.getElementById('related-products');
    
    if (!produto) {
        if (container) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Produto não encontrado</h3>
                    <p>O produto que você está procurando não existe ou foi removido.</p>
                    <a href="produtos.html" class="btn btn-primary">Voltar para Produtos</a>
                </div>
            `;
        }
        return;
    }
    
    // Atualizar breadcrumb
    if (breadcrumbCategory) breadcrumbCategory.textContent = produto.categoria;
    if (breadcrumbName) breadcrumbName.textContent = produto.nome;
    
    // Renderizar detalhes do produto
    if (container) {
        // Criar lista de especificações
        const especificacoesHTML = Object.entries(produto.especificacoes)
            .map(([chave, valor]) => `
                <li>
                    <span class="spec-label">${chave}:</span>
                    <span class="spec-value">${valor}</span>
                </li>
            `).join('');
        
        // Criar miniaturas de imagens
        const thumbnailsHTML = [produto.imagem, ...produto.imagensAdicionais]
            .map((img, index) => `
                <div class="product-thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}" onclick="trocarImagemPrincipal('${img}', this)">
                    <img src="${img}" alt="${produto.nome} - Vista ${index + 1}">
                </div>
            `).join('');
        
        container.innerHTML = `
            <div class="product-detail-images">
                <div class="product-main-image">
                    <img src="${produto.imagem}" alt="${produto.nome}" id="main-product-image">
                </div>
                <div class="product-thumbnails">
                    ${thumbnailsHTML}
                </div>
            </div>
            
            <div class="product-detail-info">
                <span class="product-category-large">${produto.categoria}</span>
                <h1>${produto.nome}</h1>
                <div class="product-price-large">${formatarPreco(produto.preco)}</div>
                
                <p class="product-description-full">${produto.descricaoLonga}</p>
                
                <div class="product-actions-large">
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="alterarQuantidade(-1)">-</button>
                        <input type="number" id="product-quantity" value="1" min="1" max="${produto.estoque}">
                        <button class="quantity-btn" onclick="alterarQuantidade(1)">+</button>
                    </div>
                    <button class="btn btn-primary" onclick="adicionarAoCarrinhoComQuantidade(${produto.id})">
                        <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
                    </button>
                </div>
                
                <div class="product-specs">
                    <h3>Especificações Técnicas</h3>
                    <ul class="specs-list">
                        ${especificacoesHTML}
                    </ul>
                </div>
            </div>
        `;
    }
    
    // Renderizar produtos relacionados (mesma categoria)
    if (relatedContainer) {
        const produtosRelacionados = produtos
            .filter(p => p.id !== id && p.categoria === produto.categoria)
            .slice(0, 3);
        
        if (produtosRelacionados.length > 0) {
            relatedContainer.innerHTML = produtosRelacionados.map(p => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${p.imagem}" alt="${p.nome}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${p.categoria}</div>
                        <h3 class="product-name">${p.nome}</h3>
                        <div class="product-price">${formatarPreco(p.preco)}</div>
                        <div class="product-actions">
                            <a href="produto-detalhe.html?id=${p.id}" class="btn btn-secondary btn-small">Ver Detalhes</a>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            relatedContainer.innerHTML = `
                <div class="empty-state">
                    <p>Não há produtos relacionados no momento.</p>
                </div>
            `;
        }
    }
}

// Função para trocar a imagem principal
function trocarImagemPrincipal(src, elemento) {
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        mainImage.src = src;
    }
    
    // Atualizar miniaturas ativas
    document.querySelectorAll('.product-thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    
    elemento.classList.add('active');
}

// Função para alterar quantidade
function alterarQuantidade(mudanca) {
    const input = document.getElementById('product-quantity');
    if (!input) return;
    
    let valor = parseInt(input.value) + mudanca;
    const max = parseInt(input.max);
    const min = parseInt(input.min);
    
    if (valor > max) valor = max;
    if (valor < min) valor = min;
    
    input.value = valor;
}

// Adicionar ao carrinho com quantidade específica
function adicionarAoCarrinhoComQuantidade(id) {
    const input = document.getElementById('product-quantity');
    const quantidade = input ? parseInt(input.value) : 1;
    
    adicionarAoCarrinho(id, quantidade);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    renderizarDetalhesProduto();
});