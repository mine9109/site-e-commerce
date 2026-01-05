// produtos.js - Funcionalidades específicas da página de produtos

// Função para renderizar produtos
function renderizarProdutos(produtosParaRenderizar) {
    const container = document.getElementById('products-grid');
    const emptyState = document.getElementById('products-empty');
    
    if (!container) return;
    
    if (produtosParaRenderizar.length === 0) {
        container.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    container.style.display = 'grid';
    
    container.innerHTML = produtosParaRenderizar.map(produto => `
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

// Filtragem de produtos
function inicializarFiltros() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-btn');
    
    let produtosFiltrados = [...produtos];
    let categoriaAtiva = 'all';
    let termoBusca = '';
    
    // Filtrar por categoria
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Atualizar botão ativo
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Atualizar categoria ativa
            categoriaAtiva = this.getAttribute('data-category');
            
            // Aplicar filtros
            aplicarFiltros();
        });
    });
    
    // Buscar produtos
    function buscarProdutos() {
        termoBusca = searchInput ? searchInput.value.toLowerCase().trim() : '';
        aplicarFiltros();
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', buscarProdutos);
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', buscarProdutos);
    }
    
    // Aplicar todos os filtros
    function aplicarFiltros() {
        produtosFiltrados = produtos.filter(produto => {
            // Filtrar por categoria
            const categoriaMatch = categoriaAtiva === 'all' || produto.categoria === categoriaAtiva;
            
            // Filtrar por busca
            const buscaMatch = !termoBusca || 
                produto.nome.toLowerCase().includes(termoBusca) ||
                produto.descricao.toLowerCase().includes(termoBusca) ||
                produto.categoria.toLowerCase().includes(termoBusca);
            
            return categoriaMatch && buscaMatch;
        });
        
        renderizarProdutos(produtosFiltrados);
    }
    
    // Renderizar todos os produtos inicialmente
    renderizarProdutos(produtosFiltrados);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    inicializarFiltros();
});