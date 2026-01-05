// checkout.js - Funcionalidades da página de finalização

// Carregar resumo do pedido
function carregarResumoPedido() {
    const container = document.getElementById('order-items');
    const subtotalElement = document.getElementById('order-subtotal');
    const shippingElement = document.getElementById('order-shipping');
    const totalElement = document.getElementById('order-total');
    
    if (!container) return;
    
    if (carrinho.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Seu carrinho está vazio.</p>
                <a href="produtos.html" class="btn btn-primary">Voltar às Compras</a>
            </div>
        `;
        return;
    }
    
    // Calcular subtotal
    const subtotal = carrinho.reduce((total, item) => {
        return total + (item.preco * item.quantidade);
    }, 0);
    
    // Valor do frete (simulado)
    const frete = 15.90;
    const total = subtotal + frete;
    
    // Renderizar itens
    container.innerHTML = carrinho.map(item => {
        const subtotalItem = item.preco * item.quantidade;
        
        return `
            <div class="order-item">
                <div class="order-item-image">
                    <img src="${item.imagem}" alt="${item.nome}">
                </div>
                <div class="order-item-details">
                    <div class="order-item-name">${item.nome}</div>
                    <div class="order-item-quantity">Quantidade: ${item.quantidade}</div>
                </div>
                <div class="order-item-price">${formatarPreco(subtotalItem)}</div>
            </div>
        `;
    }).join('');
    
    // Atualizar totais
    if (subtotalElement) subtotalElement.textContent = formatarPreco(subtotal);
    if (shippingElement) shippingElement.textContent = formatarPreco(frete);
    if (totalElement) totalElement.textContent = formatarPreco(total);
}

// Buscar endereço pelo CEP (simulado)
function buscarCEP() {
    const cepInput = document.getElementById('cep');
    const addressInput = document.getElementById('address');
    const neighborhoodInput = document.getElementById('neighborhood');
    const cityInput = document.getElementById('city');
    const stateSelect = document.getElementById('state');
    const shippingAddress = document.getElementById('shipping-address');
    
    if (!cepInput || !cepInput.value) {
        alert('Por favor, digite um CEP.');
        return;
    }
    
    const cep = cepInput.value.replace(/\D/g, '');
    
    if (cep.length !== 8) {
        alert('CEP inválido. Digite um CEP com 8 dígitos.');
        return;
    }
    
    // Simular consulta a API ViaCEP (dados fictícios)
    // Em um caso real, você faria uma requisição para a API ViaCEP
    const enderecosFicticios = [
        {
            cep: '01001000',
            logradouro: 'Praça da Sé',
            bairro: 'Sé',
            localidade: 'São Paulo',
            uf: 'SP'
        },
        {
            cep: '20040002',
            logradouro: 'Rua Primeiro de Março',
            bairro: 'Centro',
            localidade: 'Rio de Janeiro',
            uf: 'RJ'
        },
        {
            cep: '30130005',
            logradouro: 'Rua da Bahia',
            bairro: 'Centro',
            localidade: 'Belo Horizonte',
            uf: 'MG'
        }
    ];
    
    // Verificar se o CEP está na lista fictícia
    let enderecoEncontrado = enderecosFicticios.find(e => e.cep === cep);
    
    // Se não encontrou, usar um endereço genérico
    if (!enderecoEncontrado) {
        enderecoEncontrado = {
            logradouro: 'Rua Exemplo',
            bairro: 'Centro',
            localidade: 'Cidade',
            uf: 'SP'
        };
    }
    
    // Preencher campos
    if (addressInput) addressInput.value = enderecoEncontrado.logradouro;
    if (neighborhoodInput) neighborhoodInput.value = enderecoEncontrado.bairro;
    if (cityInput) cityInput.value = enderecoEncontrado.localidade;
    if (stateSelect) stateSelect.value = enderecoEncontrado.uf;
    
    // Atualizar resumo do endereço
    if (shippingAddress) {
        shippingAddress.innerHTML = `
            <p><strong>${enderecoEncontrado.logradouro}</strong></p>
            <p>${enderecoEncontrado.bairro}, ${enderecoEncontrado.localidade} - ${enderecoEncontrado.uf}</p>
            <p>CEP: ${cep}</p>
        `;
    }
    
    alert('Endereço preenchido automaticamente! Verifique se está correto.');
}

// Validar formulário de checkout
function validarCheckout(form) {
    // Validar campos obrigatórios
    const camposObrigatorios = [
        'fullname', 'cpf', 'email', 'phone', 'cep', 
        'address', 'number', 'neighborhood', 'city', 'state'
    ];
    
    for (const campoId of camposObrigatorios) {
        const campo = form.querySelector(`#${campoId}`);
        if (campo && !campo.value.trim()) {
            alert(`Por favor, preencha o campo: ${campo.previousElementSibling?.textContent || campoId}`);
            campo.focus();
            return false;
        }
    }
    
    // Validar CPF (formato básico)
    const cpf = form.querySelector('#cpf').value.replace(/\D/g, '');
    if (cpf.length !== 11) {
        alert('CPF inválido. Deve conter 11 dígitos.');
        return false;
    }
    
    // Validar e-mail
    const email = form.querySelector('#email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um e-mail válido.');
        return false;
    }
    
    // Validar carrinho não vazio
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio. Adicione produtos antes de finalizar a compra.');
        return false;
    }
    
    return true;
}

// Processar finalização da compra
function processarCheckout(e) {
    e.preventDefault();
    
    const form = e.target;
    
    if (!validarCheckout(form)) {
        return;
    }
    
    // Coletar dados do formulário
    const dadosCliente = {
        nome: form.querySelector('#fullname').value,
        cpf: form.querySelector('#cpf').value,
        email: form.querySelector('#email').value,
        telefone: form.querySelector('#phone').value,
        endereco: {
            cep: form.querySelector('#cep').value,
            logradouro: form.querySelector('#address').value,
            numero: form.querySelector('#number').value,
            complemento: form.querySelector('#complement').value,
            bairro: form.querySelector('#neighborhood').value,
            cidade: form.querySelector('#city').value,
            estado: form.querySelector('#state').value
        },
        metodoPagamento: form.querySelector('input[name="payment"]:checked').value,
        observacoes: form.querySelector('#notes').value,
        produtos: [...carrinho],
        data: new Date().toISOString()
    };
    
    // Em um caso real, aqui você enviaria os dados para um servidor
    // Por enquanto, vamos simular o processamento
    
    // Simular processamento
    setTimeout(() => {
        // Limpar carrinho
        carrinho.length = 0;
        localStorage.removeItem('carrinho');
        atualizarContadorCarrinho();
        
        // Mostrar mensagem de sucesso
        alert(`Compra finalizada com sucesso!\n\nUm e-mail de confirmação foi enviado para ${dadosCliente.email}\nNúmero do pedido: #${Math.floor(Math.random() * 1000000)}`);
        
        // Redirecionar para página inicial
        window.location.href = 'index.html';
    }, 1500);
}

// Formatar CPF enquanto digita
function formatarCPF(input) {
    let cpf = input.value.replace(/\D/g, '');
    
    if (cpf.length > 9) {
        cpf = cpf.substring(0, 3) + '.' + cpf.substring(3, 6) + '.' + cpf.substring(6, 9) + '-' + cpf.substring(9, 11);
    } else if (cpf.length > 6) {
        cpf = cpf.substring(0, 3) + '.' + cpf.substring(3, 6) + '.' + cpf.substring(6);
    } else if (cpf.length > 3) {
        cpf = cpf.substring(0, 3) + '.' + cpf.substring(3);
    }
    
    input.value = cpf;
}

// Formatar telefone enquanto digita
function formatarTelefone(input) {
    let telefone = input.value.replace(/\D/g, '');
    
    if (telefone.length > 10) {
        telefone = '(' + telefone.substring(0, 2) + ') ' + telefone.substring(2, 7) + '-' + telefone.substring(7, 11);
    } else if (telefone.length > 6) {
        telefone = '(' + telefone.substring(0, 2) + ') ' + telefone.substring(2, 6) + '-' + telefone.substring(6);
    } else if (telefone.length > 2) {
        telefone = '(' + telefone.substring(0, 2) + ') ' + telefone.substring(2);
    } else if (telefone.length > 0) {
        telefone = '(' + telefone;
    }
    
    input.value = telefone;
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    carregarResumoPedido();
    
    // Inicializar busca de CEP
    const searchCepBtn = document.getElementById('search-cep');
    const cepInput = document.getElementById('cep');
    
    if (searchCepBtn) {
        searchCepBtn.addEventListener('click', buscarCEP);
    }
    
    if (cepInput) {
        // Formatar CEP enquanto digita
        cepInput.addEventListener('input', function() {
            let cep = this.value.replace(/\D/g, '');
            
            if (cep.length > 5) {
                cep = cep.substring(0, 5) + '-' + cep.substring(5, 8);
            }
            
            this.value = cep;
        });
        
        // Buscar CEP com Enter
        cepInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                buscarCEP();
            }
        });
    }
    
    // Formatar CPF e telefone
    const cpfInput = document.getElementById('cpf');
    const phoneInput = document.getElementById('phone');
    
    if (cpfInput) {
        cpfInput.addEventListener('input', function() {
            formatarCPF(this);
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatarTelefone(this);
        });
    }
    
    // Inicializar formulário de checkout
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', processarCheckout);
    }
});