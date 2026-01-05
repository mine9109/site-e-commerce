// carrinho.js - Funcionalidades específicas da página do carrinho

// Carregar itens do carrinho
function carregarCarrinho() {
    const container = document.getElementById('cart-items');
    const emptyState = document.getElementById('cart-empty');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!container) return;
    
    if (carrinho.length === 0) {
        container.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        if (checkoutBtn) checkoutBtn.style.display = 'none';
        atualizarResumoCarrinho();
        return;
    }
    
    if (emptyState) emptyState.style.display = 'none';
    if (checkoutBtn) checkoutBtn.style.display = 'block';
    
    // Renderizar itens do carrinho
    container.innerHTML = carrinho.map(item => {
        const produto = produtos.find(p => p.id === item.id);
        const subtotal = item.preco * item.quantidade;
        
        return `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.imagem}" alt="${item.nome}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-header">
                        <h3 class="cart-item-name">${item.nome}</h3>
                        <div class="cart-item-price">${formatarPreco(item.preco)}</div>
                    </div>
                    <div class="cart-item-footer">
                        <div class="cart-item-quantity">
                            <span>Quantidade:</span>
                            <div class="quantity-control">
                                <button onclick="alterarQuantidadeCarrinho(${item.id}, ${item.quantidade - 1})">-</button>
                                <input type="number" value="${item.quantidade}" min="1" 
                                    onchange="alterarQuantidadeCarrinho(${item.id}, parseInt(this.value))">
                                <button onclick="alterarQuantidadeCarrinho(${item.id}, ${item.quantidade + 1})">+</button>
                            </div>
                        </div>
                        <div class="cart-item-subtotal">
                            <strong>Subtotal: ${formatarPreco(subtotal)}</strong>
                        </div>
                        <button class="remove-item" onclick="removerDoCarrinho(${item.id})">
                            <i class="fas fa-trash"></i> Remover
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    atualizarResumoCarrinho();
}

// Atualizar resumo do carrinho
function atualizarResumoCarrinho() {
    // Calcular subtotal
    const subtotal = carrinho.reduce((total, item) => {
        return total + (item.preco * item.quantidade);
    }, 0);
    
    // Atualizar elementos
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) {
        subtotalElement.textContent = formatarPreco(subtotal);
    }
    
    if (totalElement) {
        // Calcular total (subtotal + frete)
        const shippingElement = document.getElementById('shipping');
        const shipping = shippingElement ? parseFloat(shippingElement.textContent.replace('R$', '').replace(',', '.')) || 0 : 0;
        const total = subtotal + shipping;
        
        totalElement.textContent = formatarPreco(total);
    }
}

// Calcular frete via CEP (simulado)
function calcularFrete() {
    const cepInput = document.getElementById('cep-input');
    const shippingOptions = document.getElementById('shipping-options');
    const shippingResult = document.getElementById('shipping-result');
    const shippingElement = document.getElementById('shipping');
    
    if (!cepInput || !cepInput.value) {
        alert('Por favor, digite um CEP válido.');
        return;
    }
    
    // Simular consulta a API de CEP
    const cep = cepInput.value.replace(/\D/g, '');
    
    if (cep.length !== 8) {
        alert('CEP inválido. Digite um CEP com 8 dígitos.');
        return;
    }
    
    // Simular resposta da API (valores fictícios)
    const opcoesFrete = [
        { nome: 'Normal', prazo: '7-10 dias úteis', valor: 15.90 },
        { nome: 'Expresso', prazo: '3-5 dias úteis', valor: 29.90 },
        { nome: 'Premium', prazo: '1-2 dias úteis', valor: 49.90 }
    ];
    
    // Renderizar opções de frete
    if (shippingOptions) {
        shippingOptions.innerHTML = opcoesFrete.map(opcao => `
            <div class="shipping-option">
                <div>
                    <strong>${opcao.nome}</strong>
                    <div class="shipping-prazo">${opcao.prazo}</div>
                </div>
                <div class="shipping-valor">${formatarPreco(opcao.valor)}</div>
            </div>
        `).join('');
        
        // Adicionar evento de seleção
        const options = shippingOptions.querySelectorAll('.shipping-option');
        options.forEach((option, index) => {
            option.addEventListener('click', () => {
                // Remover seleção anterior
                options.forEach(opt => opt.classList.remove('selected'));
                
                // Selecionar nova opção
                option.classList.add('selected');
                
                // Atualizar valor do frete
                const valorFrete = opcoesFrete[index].valor;
                if (shippingElement) {
                    shippingElement.textContent = formatarPreco(valorFrete);
                }
                
                // Mostrar confirmação
                if (shippingResult) {
                    shippingResult.innerHTML = `
                        <strong>Frete ${opcao.nome} selecionado:</strong><br>
                        ${formatarPreco(valorFrete)} - ${opcao.prazo}
                    `;
                }
                
                // Atualizar resumo
                atualizarResumoCarrinho();
            });
        });
    }
    
    // Mostrar mensagem de sucesso
    if (shippingResult) {
        shippingResult.innerHTML = `
            <strong>CEP ${cep} localizado!</strong><br>
            Selecione uma opção de frete acima.
        `;
    }
}

// Alterar quantidade no carrinho (função global)
window.alterarQuantidadeCarrinho = function(id, quantidade) {
    atualizarQuantidadeCarrinho(id, quantidade);
};

// Formatar CEP enquanto digita
function formatarCEP(input) {
    let cep = input.value.replace(/\D/g, '');
    
    if (cep.length > 5) {
        cep = cep.substring(0, 5) + '-' + cep.substring(5, 8);
    }
    
    input.value = cep;
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    carregarCarrinho();
    
    // Inicializar cálculo de frete
    const calculateBtn = document.getElementById('calculate-shipping');
    const cepInput = document.getElementById('cep-input');
    
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calcularFrete);
    }
    
    if (cepInput) {
        // Formatar CEP enquanto digita
        cepInput.addEventListener('input', function() {
            formatarCEP(this);
        });
        
        // Permitir calcular com Enter
        cepInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calcularFrete();
            }
        });
    }
    
    // Inicializar botão de finalizar compra
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            if (carrinho.length === 0) {
                e.preventDefault();
                alert('Seu carrinho está vazio. Adicione produtos antes de finalizar a compra.');
            }
        });
    }
});