/**
 * * Code2Cart - Sistema E-commerce Simulado
 * Lógica completa em JavaScript Puro
 * Versão final com todas as correções (Design, Busca e Navegação).
 * */

// --- 1. Estrutura de Dados (Simulação de Banco de Dados Local) ---

const DB = {
    // Busca dados no localStorage ou inicia com valores padrão
    users: JSON.parse(localStorage.getItem('code2cart_users')) || [
        // Usuário de Exemplo (Fornecedor) para facilitar o teste de gestão
        { id: 1, name: 'Fornecedor Master', email: 'fornecedor@c2c.com', passwordHash: '123456@', role: 'fornecedor' },
        // Usuário de Exemplo (Comprador)
        { id: 2, name: 'Comprador Teste', email: 'comprador@c2c.com', passwordHash: '123456@', role: 'comprador' }
    ],
    
    products: JSON.parse(localStorage.getItem('code2cart_products')) || [
        // --- LISTA DE PRODUTOS COMPLETA ---
        { id: 1, title: 'Notebook Ultralight Pro', description: 'Um notebook fino e potente para todas as suas necessidades.', category: 'Eletrônicos', price: 4500.00, stock: 15, imageUrl: 'images/notebook.png', active: true },
        { id: 2, title: 'Smartwatch Esportivo X', description: 'Monitor de frequência cardíaca e GPS integrado.', category: 'Vestuário', price: 899.99, stock: 50, imageUrl: 'images/default.png', active: true },
        { id: 3, title: 'Cadeira Gamer Ergonômica', description: 'Conforto supremo para longas sessões de jogos.', category: 'Casa e Decoração', price: 1250.50, stock: 5, imageUrl: 'images/product-default.jpg', active: false }, 
        { id: 4, title: 'Smart TV Crystal 4K 50"', description: 'Experiência de cinema com resolução 4K. Ideal para filmes e jogos.', category: 'Eletrônicos', price: 2899.00, stock: 15, imageUrl: 'images/smart-tv.png', active: true },
        { id: 5, title: 'Smartphone Ultra Edge 128GB', description: 'Câmera profissional e bateria de longa duração. Performance imbatível.', category: 'Eletrônicos', price: 1999.50, stock: 30, imageUrl: 'images/smartphone.png', active: true },
        { id: 6, title: 'Fone de Ouvido Premium ANC', description: 'Cancelamento de ruído ativo e som de alta fidelidade para o seu dia a dia.', category: 'Eletrônicos', price: 599.90, stock: 55, imageUrl: 'images/fone.png', active: true },
        { id: 7, title: 'Máquina de Café Espresso Pro', description: 'Faça seu café como um barista. Moedor e vaporizador integrados.', category: 'Casa', price: 1250.00, stock: 12, imageUrl: 'images/cafeteira.png', active: true },
        { id: 8, title: 'Air Fryer Digital 5 Litros', description: 'Cozinhe sem óleo, de forma prática e saudável. Painel digital touch.', category: 'Casa', price: 450.00, stock: 22, imageUrl: 'images/air-fryer.png', active: true },
        { id: 9, title: 'Liquidificador Turbo Master', description: 'Potência máxima para triturar gelo e fazer vitaminas cremosas.', category: 'Casa', price: 199.90, stock: 40, imageUrl: 'images/liquidificador.png', active: true },
        { id: 10, title: 'Tênis de Corrida Leve Performance', description: 'Amortecimento responsivo e design ultraleve para longas distâncias.', category: 'Moda', price: 380.00, stock: 60, imageUrl: 'images/tenis.png', active: true },
        { id: 11, title: 'Calça Jeans Slim Fit Premium', description: 'Jeans de alta qualidade com caimento perfeito para o dia a dia.', category: 'Moda', price: 159.90, stock: 80, imageUrl: 'images/calca-jeans.png', active: true },
        { id: 12, title: 'Bicicleta Mountain Bike Aro 29', description: 'Ideal para trilhas e passeios urbanos. Câmbio de 21 marchas.', category: 'Esportes', price: 1499.00, stock: 8, imageUrl: 'images/bicicleta.png', active: true },
        { id: 13, title: 'Bola de Futebol Oficial Pro', description: 'Tecnologia de termofusão para maior precisão e durabilidade.', category: 'Esportes', price: 120.00, stock: 90, imageUrl: 'images/bola-futebol.png', active: true },
    ],
    cart: JSON.parse(localStorage.getItem('code2cart_cart')) || [],
    currentUser: JSON.parse(localStorage.getItem('code2cart_currentUser')) || null, // Usuário logado
    nextProductId: JSON.parse(localStorage.getItem('code2cart_nextProductId')) || 14, 
};


// --- 2. Funções de Persistência ---

const persistData = () => {
    localStorage.setItem('code2cart_users', JSON.stringify(DB.users));
    localStorage.setItem('code2cart_products', JSON.stringify(DB.products));
    localStorage.setItem('code2cart_cart', JSON.stringify(DB.cart));
    localStorage.setItem('code2cart_currentUser', JSON.stringify(DB.currentUser));
    localStorage.setItem('code2cart_nextProductId', JSON.stringify(DB.nextProductId));
};

// --- 3. Controle de UI e Navegação ---

const showPage = (pageId) => {
    // 1. Oculta todas as páginas
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active-page');
    });

    // 2. Mostra a página desejada
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.classList.add('active-page');
    }
    
    // 3. Atualiza conteúdo dinâmico
    if (pageId === 'home') {
        // CORRIGIDO: renderProductList será chamada por handleProductSearch ou renderCategoryNav
    } else if (pageId === 'my-account') {
        renderMyAccount();
    } else if (pageId === 'product-management') {
        renderProductManagement();
    } else if (pageId === 'cart') {
        renderCart();
    } else if (pageId === 'project-vision') {
        // Renderiza conteúdo estático do projeto
        document.getElementById('page-project-vision').innerHTML = `
            <h2>Visão do Projeto: Code2Cart</h2>
            <p>O <strong>Code2Cart</strong> é um projeto de e-commerce totalmente desenvolvido em **HTML, CSS e JavaScript puro**, simulando a lógica de grandes plataformas como Magalu, Mercado Livre e Amazon, sem utilizar qualquer tecnologia de backend.</p>
            <h3>🎯 Missão</h3>
            <p>Demonstrar a capacidade do JavaScript de gerenciar estados, dados e interatividade complexa no lado do cliente (frontend).</p>
            <h3>🌟 Objetivos</h3>
            <ul>
                <li>Criar uma interface moderna, responsiva e intuitiva.</li>
                <li>Simular um "banco de dados" local com persistência via \`localStorage\`.</li>
                <li>Implementar módulos de usuário, gestão de produtos e carrinho de compras.</li>
            </ul>
        `;
    }
};

const setupNavigation = () => {
    // Configura cliques nos botões de navegação e rodapé
    document.querySelectorAll('.nav-link, .logo, [data-page]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = el.getAttribute('data-page') || 'home';
            showPage(pageId);
            
            // Se for para a Home, garante que todos os produtos sejam listados e o filtro seja 'Todos'
            if (pageId === 'home') {
                renderProductList(DB.products.filter(p => p.active));
                document.querySelectorAll('.category-item').forEach(b => b.classList.remove('active'));
                document.querySelector('.category-item[data-category="Todos"]')?.classList.add('active');
            }
        });
    });
};

const updateUIForUser = () => {
    const { currentUser } = DB;
    const isLoggedIn = !!currentUser;
    const isSupplier = isLoggedIn && currentUser.role === 'fornecedor';
    
    // Oculta/Mostra botões de login/sair
    document.getElementById('logout-button').style.display = isLoggedIn ? 'inline-block' : 'none';
    
    // Atualiza o texto do botão Conta
    const accountButton = document.querySelector('.nav-link[data-page="my-account"]');
    if (accountButton) {
        accountButton.innerHTML = isLoggedIn ? `<i class="fas fa-user"></i> Olá, ${currentUser.name.split(' ')[0]}` : `<i class="fas fa-user"></i> Conta`;
    }

    // Oculta/Mostra botão de Gestão de Produtos
    const supplierButton = document.querySelector('.supplier-only');
    if(supplierButton) {
        supplierButton.style.display = isSupplier ? 'inline-block' : 'none';
    }
};

const handleLogout = () => {
    DB.currentUser = null;
    DB.cart = []; // Limpa carrinho ao deslogar
    persistData();
    updateUIForUser();
    updateCartCount();
    showPage('home');
    renderProductList(DB.products.filter(p => p.active));
};

document.getElementById('logout-button')?.addEventListener('click', handleLogout);

// --- 4. Módulo: Minha Conta (Login/Cadastro/Perfil) ---

const renderMyAccount = () => {
    const accountPage = document.getElementById('page-my-account');
    
    if (DB.currentUser) {
        accountPage.innerHTML = renderProfileForm();
        setupProfileFormListeners();
    } else {
        accountPage.innerHTML = renderLoginForm();
        setupAccountFormListeners();
    }
};

const renderLoginForm = () => `
    <div class="account-card">
        <h3>Login</h3>
        <form id="login-form">
            <div class="form-group">
                <label for="login-email">E-mail</label>
                <input type="email" id="login-email" required>
            </div>
            <div class="form-group">
                <label for="login-password">Senha</label>
                <input type="password" id="login-password" required>
            </div>
            <button type="submit" class="btn-primary">Entrar</button>
        </form>
        <span class="toggle-link" id="show-register">Não tem conta? Cadastre-se</span>
        <span class="toggle-link" id="forgot-password">Esqueci a Senha</span>
    </div>
`;

const renderRegisterForm = () => `
    <div class="account-card">
        <h3>Cadastro</h3>
        <form id="register-form">
            <div class="form-group">
                <label for="reg-name">Nome</label>
                <input type="text" id="reg-name" required>
            </div>
            <div class="form-group">
                <label for="reg-email">E-mail</label>
                <input type="email" id="reg-email" required>
                <span class="error-message" id="reg-email-error"></span>
            </div>
            <div class="form-group">
                <label for="reg-password">Senha (mín. 8 caracteres, 1 número, 1 especial)</label>
                <input type="password" id="reg-password" required>
                <span class="error-message" id="reg-password-error"></span>
            </div>
            <div class="form-group">
                <label for="reg-role">Quero me cadastrar como:</label>
                <select id="reg-role" required>
                    <option value="comprador">Comprador</option>
                    <option value="fornecedor">Fornecedor</option>
                </select>
            </div>
            <button type="submit" class="btn-primary">Cadastrar</button>
        </form>
        <span class="toggle-link" id="show-login">Já tenho conta. Fazer Login</span>
    </div>
`;

const renderProfileForm = () => `
    <div class="account-card">
        <h3>Meu Perfil</h3>
        <form id="profile-form">
            <div class="form-group">
                <label for="profile-name">Nome</label>
                <input type="text" id="profile-name" value="${DB.currentUser.name}" required>
            </div>
            <div class="form-group">
                <label for="profile-email">E-mail (Não Editável)</label>
                <input type="email" id="profile-email" value="${DB.currentUser.email}" disabled>
            </div>
            <div class="form-group">
                <label>Tipo de Conta</label>
                <input type="text" value="${DB.currentUser.role.toUpperCase()}" disabled>
            </div>
            <button type="submit" class="btn-primary">Salvar Alterações</button>
        </form>
        <span class="toggle-link" id="change-password">Alterar Senha (Simulação)</span>
    </div>
`;

const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return {
        valid: minLength && hasNumber && hasSpecial
    };
};

const handleRegistration = (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;
    
    // Validação de E-mail Único e Válido
    if (!email.includes('@') || DB.users.some(u => u.email === email)) {
        alert('E-mail inválido ou já cadastrado.');
        document.getElementById('reg-email-error').textContent = 'E-mail inválido ou já cadastrado.';
        return;
    }
    document.getElementById('reg-email-error').textContent = '';

    // Validação de Senha
    const validation = validatePassword(password);
    if (!validation.valid) {
        document.getElementById('reg-password-error').textContent = 'A senha deve ter 8+ caracteres, 1 número e 1 caractere especial.';
        return;
    }
    document.getElementById('reg-password-error').textContent = '';

    // Criação de usuário
    const newUser = {
        id: DB.users.length + 1,
        name,
        email,
        passwordHash: password, 
        role
    };

    DB.users.push(newUser);
    persistData();
    alert('Cadastro realizado com sucesso! Faça login.');
    showPage('my-account'); 
};

const handleLogin = (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const user = DB.users.find(u => u.email === email && u.passwordHash === password);

    if (user) {
        DB.currentUser = user;
        persistData();
        updateUIForUser();
        alert(`Bem-vindo(a), ${user.name.split(' ')[0]}!`);
        showPage('home');
        renderProductList(DB.products.filter(p => p.active)); // Garante a lista de produtos após o login
    } else {
        alert('E-mail ou senha incorretos.');
    }
};

const handleProfileUpdate = (e) => {
    e.preventDefault();
    const newName = document.getElementById('profile-name').value.trim();

    if (newName) {
        const userIndex = DB.users.findIndex(u => u.id === DB.currentUser.id);
        if (userIndex !== -1) {
            DB.users[userIndex].name = newName;
            DB.currentUser.name = newName;
            persistData();
            updateUIForUser();
            alert('Perfil atualizado com sucesso!');
        }
    }
};

const handleForgotPassword = () => {
    const email = prompt('Digite seu e-mail para recuperação de senha:');
    if (email && DB.users.some(u => u.email === email.trim())) {
        alert(`E-mail de recuperação de senha enviado para ${email.trim()} (Simulação).`);
    } else if (email) {
        alert('E-mail não encontrado.');
    }
};

const setupAccountFormListeners = () => {
    document.getElementById('show-register')?.addEventListener('click', () => {
        document.getElementById('page-my-account').innerHTML = renderRegisterForm();
        setupAccountFormListeners(); 
    });
    
    document.getElementById('show-login')?.addEventListener('click', () => {
        document.getElementById('page-my-account').innerHTML = renderLoginForm();
        setupAccountFormListeners(); 
    });

    document.getElementById('forgot-password')?.addEventListener('click', handleForgotPassword);

    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('register-form')?.addEventListener('submit', handleRegistration);
};

const setupProfileFormListeners = () => {
    document.getElementById('profile-form')?.addEventListener('submit', handleProfileUpdate);
    document.getElementById('change-password')?.addEventListener('click', () => {
        alert('Você seria redirecionado para um formulário de alteração de senha (Simulação).');
    });
};

// --- 5. Módulo: Produtos (Home) ---

const renderProductList = (productsToDisplay) => {
    const productListContainer = document.getElementById('product-list');
    
    // CORRIGIDO: Sempre limpa a lista antes de renderizar
    productListContainer.innerHTML = ''; 

    if (productsToDisplay.length === 0) {
        // CORRIGIDO: Mensagem de erro se não encontrar produtos
        productListContainer.innerHTML = '<p style="text-align: center; width: 100%;">Nenhum produto encontrado para sua busca.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.imageUrl}" alt="${product.title}">
            <div class="card-content">
                <h3>${product.title}</h3>
                <p class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                <button class="btn-primary add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Detalhes / Comprar
                </button>
            </div>
        `;
        productListContainer.appendChild(productCard);
    });

    setupProductListeners();
    renderCategoryNav(productsToDisplay);
};

const renderCategoryNav = (products) => {
    const categoryListContainer = document.querySelector('.category-list');
    categoryListContainer.innerHTML = '';
    
    const allCategories = products.map(p => p.category);
    const uniqueCategories = [...new Set(allCategories)].sort();
    
    // ABA "TODOS OS PRODUTOS" DEVE RETORNAR À HOME
    categoryListContainer.innerHTML += `<button class="category-item active" data-category="Todos" data-action="home">Todos os Produtos</button>`;

    uniqueCategories.forEach(category => {
        if (category) {
            categoryListContainer.innerHTML += `<button class="category-item" data-category="${category}" data-action="filter">${category}</button>`;
        }
    });

    categoryListContainer.querySelectorAll('.category-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedCategory = e.target.getAttribute('data-category');
            const action = e.target.getAttribute('data-action'); 

            categoryListContainer.querySelectorAll('.category-item').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            if (action === 'home' || selectedCategory === 'Todos') {
                // Se for "Todos os Produtos", retorna à home e renderiza todos os ativos
                showPage('home'); 
                renderProductList(DB.products.filter(p => p.active));
                document.getElementById('product-search').value = ''; // Limpa a busca
            } else {
                // Se for filtro, filtra pela categoria
                const filteredProducts = DB.products.filter(p => p.active && p.category === selectedCategory);
                renderProductList(filteredProducts);
                document.getElementById('product-search').value = ''; // Limpa a busca
            }
        });
    });
};


const setupProductListeners = () => {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.getAttribute('data-id'));
            addToCart(productId); 
        });
    });

    document.getElementById('search-button')?.addEventListener('click', handleProductSearch);
    document.getElementById('product-search')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleProductSearch();
        }
    });
};

const handleProductSearch = () => {
    const searchInput = document.getElementById('product-search');
    // CORRIGIDO: Garante que o input existe antes de tentar ler o valor
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';

    if (searchTerm === '') {
        // Se a busca estiver vazia, retorna todos os produtos ativos (HOME)
        renderProductList(DB.products.filter(p => p.active));
        showPage('home'); 
        return;
    }

    // Lógica de filtragem funcionando
    const filtered = DB.products.filter(p => 
        p.active && (p.title.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm))
    );

    // Renderiza os resultados da busca e vai para a página home
    renderProductList(filtered);
    showPage('home'); 
    
    // Desativa o filtro de categoria para refletir o resultado da busca
    document.querySelectorAll('.category-item').forEach(b => b.classList.remove('active'));
    document.querySelector('.category-item[data-category="Todos"]')?.classList.add('active');
};

// --- 6. Módulo: Carrinho de Compras ---

const updateCartCount = () => {
    const count = DB.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
};

const addToCart = (productId, quantity = 1) => {
    if (!DB.currentUser) {
        alert('Você precisa estar logado para adicionar produtos ao carrinho.');
        showPage('my-account');
        return;
    }

    const product = DB.products.find(p => p.id === productId && p.active);
    if (!product) {
        alert('Produto indisponível.');
        return;
    }
    
    if (product.stock < quantity) {
        alert('Estoque insuficiente.');
        return;
    }

    const cartItem = DB.cart.find(item => item.productId === productId);

    if (cartItem) {
        if (cartItem.quantity + quantity > product.stock) {
             alert('Você atingiu o limite de estoque disponível para este item no carrinho.');
             return;
        }
        cartItem.quantity += quantity;
    } else {
        DB.cart.push({ productId, quantity });
    }

    persistData();
    updateCartCount();
    alert(`${product.title} adicionado ao carrinho!`);
};

const renderCart = () => {
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutButton = document.getElementById('checkout-button');
    
    cartContainer.innerHTML = '';
    
    let total = 0;

    if (DB.cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center;">Seu carrinho está vazio.</p>';
        checkoutButton.disabled = true;
        cartTotalElement.textContent = '0,00';
        return;
    }

    DB.cart.forEach(item => {
        const product = DB.products.find(p => p.id === item.productId);
        if (!product || !product.active) return; 

        const subtotal = product.price * item.quantity;
        total += subtotal;

        const cartItemHTML = `
            <div class="cart-item" data-id="${product.id}">
                <img src="${product.imageUrl}" alt="${product.title}">
                <div class="item-details">
                    <h4>${product.title}</h4>
                    <p>Preço: R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                    <p>Estoque: ${product.stock}</p>
                </div>
                <div class="item-quantity">
                    <input type="number" min="1" max="${product.stock}" value="${item.quantity}" 
                           data-id="${product.id}" class="quantity-input">
                </div>
                <div class="item-subtotal">
                    <p>Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}</p>
                </div>
                <button class="btn-secondary remove-from-cart" data-id="${product.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartContainer.insertAdjacentHTML('beforeend', cartItemHTML);
    });
    
    cartTotalElement.textContent = total.toFixed(2).replace('.', ',');
    checkoutButton.disabled = false;
    
    setupCartListeners();
};

const setupCartListeners = () => {
    document.querySelectorAll('.remove-from-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });

    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            const newQuantity = parseInt(e.target.value);
            updateCartItemQuantity(productId, newQuantity);
        });
    });

    document.getElementById('checkout-button')?.addEventListener('click', handleCheckout);
};

const removeFromCart = (productId) => {
    DB.cart = DB.cart.filter(item => item.productId !== productId);
    persistData();
    updateCartCount();
    renderCart();
};

const updateCartItemQuantity = (productId, newQuantity) => {
    const product = DB.products.find(p => p.id === productId);
    
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    if (newQuantity > product.stock) {
        alert(`Não há estoque suficiente. Máximo: ${product.stock}`);
        document.querySelector(`.quantity-input[data-id="${productId}"]`).value = product.stock;
        newQuantity = product.stock;
    }

    const cartItem = DB.cart.find(item => item.productId === productId);
    if (cartItem) {
        cartItem.quantity = newQuantity;
        persistData();
        renderCart(); 
    }
};

const handleCheckout = () => {
    if (DB.cart.length === 0) {
        alert('Seu carrinho está vazio.');
        return;
    }

    let success = true;
    
    DB.cart.forEach(item => {
        const productIndex = DB.products.findIndex(p => p.id === item.productId);
        if (productIndex !== -1) {
            DB.products[productIndex].stock -= item.quantity;
            if (DB.products[productIndex].stock < 0) {
                DB.products[productIndex].stock = 0; 
                success = false;
            }
        }
    });

    if (success) {
        DB.cart = []; 
        persistData();
        updateCartCount();
        alert('Compra finalizada com sucesso! (Simulação)');
        showPage('home'); 
    } else {
         alert('Houve um erro no processamento do estoque. Tente novamente.');
         renderCart(); 
    }
};

// --- 7. Módulo: Gestão de Produtos (Fornecedor) ---

const renderProductManagement = () => {
    if (!DB.currentUser || DB.currentUser.role !== 'fornecedor') {
        document.getElementById('page-product-management').innerHTML = '<p>Acesso negado. Apenas fornecedores podem acessar esta página.</p>';
        return;
    }

    const managementPage = document.getElementById('page-product-management');
    
    managementPage.innerHTML = `
        <div class="management-card">
            <h3>${DB.currentEditingProduct ? 'Editar Produto' : 'Cadastrar Novo Produto'}</h3>
            ${renderProductForm()}
        </div>
        
        <div style="margin-top: 30px;">
            <h2>Lista de Produtos (${DB.products.length})</h2>
            <div class="product-management-list">
                ${renderManagementList()}
            </div>
        </div>
    `;
    
    setupProductManagementListeners();
    if (DB.currentEditingProduct) {
        fillProductForm(DB.currentEditingProduct);
    }
};

const renderProductForm = () => `
    <form id="product-form">
        <input type="hidden" id="product-id" value="">
        <div class="form-group">
            <label for="prod-title">Título (5-100 caracteres)</label>
            <input type="text" id="prod-title" minlength="5" maxlength="100" required>
        </div>
        <div class="form-group">
            <label for="prod-description">Descrição (mín. 20 caracteres)</label>
            <textarea id="prod-description" rows="3" minlength="20" required></textarea>
        </div>
        <div class="form-group">
            <label for="prod-category">Categoria</label>
            <select id="prod-category" required>
                <option value="" disabled selected>Selecione uma categoria</option>
                <option value="Eletrônicos">Eletrônicos</option>
                <option value="Vestuário">Vestuário</option>
                <option value="Casa e Decoração">Casa e Decoração</option>
                <option value="Casa">Casa</option>
                <option value="Moda">Moda</option>
                <option value="Esportes">Esportes</option>
                <option value="Alimentos">Alimentos</option>
            </select>
        </div>
        <div class="form-group">
            <label for="prod-price">Preço</label>
            <input type="number" id="prod-price" min="0.01" step="0.01" required>
        </div>
        <div class="form-group">
            <label for="prod-stock">Estoque</label>
            <input type="number" id="prod-stock" min="0" required>
        </div>
        <div class="form-group">
            <label for="prod-image">URL da Imagem (Simulação)</label>
            <input type="text" id="prod-image" value="images/product-default.jpg" required>
        </div>
        <div class="form-group">
            <input type="checkbox" id="prod-active">
            <label for="prod-active"> Produto Ativo (Visível para clientes)</label>
        </div>
        <button type="submit" class="btn-primary" id="product-form-submit">
            ${DB.currentEditingProduct ? 'Salvar Edição' : 'Cadastrar Produto'}
        </button>
        ${DB.currentEditingProduct ? '<button type="button" class="btn-secondary" id="cancel-edit">Cancelar</button>' : ''}
    </form>
`;

const renderManagementList = () => {
    if (DB.products.length === 0) {
        return '<p style="text-align: center;">Nenhum produto cadastrado.</p>';
    }

    return DB.products.map(p => `
        <div class="management-item">
            <img src="${p.imageUrl}" alt="${p.title}">
            <div class="management-details">
                <strong>${p.title}</strong>
                <p>R$ ${p.price.toFixed(2).replace('.', ',')} | Estoque: ${p.stock}</p>
                <p>Categoria: ${p.category}</p>
            </div>
            <span class="status-indicator ${p.active ? 'status-active' : 'status-inactive'}">
                ${p.active ? 'ATIVO' : 'INATIVO'}
            </span>
            <div class="management-actions">
                <button class="btn-secondary edit-product" data-id="${p.id}"><i class="fas fa-edit"></i> Editar</button>
                <button class="btn-secondary delete-product" data-id="${p.id}"><i class="fas fa-trash"></i> Excluir</button>
            </div>
        </div>
    `).join('');
};

const handleProductSubmit = (e) => {
    e.preventDefault();
    const id = document.getElementById('product-id').value;
    const title = document.getElementById('prod-title').value.trim();
    const description = document.getElementById('prod-description').value.trim();
    const category = document.getElementById('prod-category').value;
    const price = parseFloat(document.getElementById('prod-price').value);
    const stock = parseInt(document.getElementById('prod-stock').value);
    const imageUrl = document.getElementById('prod-image').value.trim() || 'images/product-default.jpg';
    const active = document.getElementById('prod-active').checked;

    // Validações
    if (price <= 0 || stock < 0) {
        alert('Preço deve ser maior que zero e Estoque não pode ser negativo.');
        return;
    }
    if (title.length < 5 || title.length > 100) {
        alert('Título deve ter entre 5 e 100 caracteres.');
        return;
    }
    if (description.length < 20) {
        alert('Descrição deve ter no mínimo 20 caracteres.');
        return;
    }
    if (!imageUrl) {
        alert('Pelo menos uma imagem é obrigatória (URL).');
        return;
    }

    if (id) {
        // Edição
        const index = DB.products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            DB.products[index] = { ...DB.products[index], title, description, category, price, stock, imageUrl, active };
            alert('Produto atualizado com sucesso!');
        }
        DB.currentEditingProduct = null; 
    } else {
        // Cadastro
        const newProduct = {
            id: DB.nextProductId++,
            title, description, category, price, stock, imageUrl, active
        };
        DB.products.push(newProduct);
        alert('Produto cadastrado com sucesso!');
    }

    persistData();
    renderProductManagement(); 
};

const fillProductForm = (product) => {
    document.getElementById('product-id').value = product.id;
    document.getElementById('prod-title').value = product.title;
    document.getElementById('prod-description').value = product.description;
    document.getElementById('prod-category').value = product.category;
    document.getElementById('prod-price').value = product.price;
    document.getElementById('prod-stock').value = product.stock;
    document.getElementById('prod-image').value = product.imageUrl;
    document.getElementById('prod-active').checked = product.active;
    document.getElementById('product-form-submit').textContent = 'Salvar Edição';
};

const handleEditProduct = (id) => {
    DB.currentEditingProduct = DB.products.find(p => p.id === id);
    renderProductManagement();
};

const handleDeleteProduct = (id) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
        DB.products = DB.products.filter(p => p.id !== id);
        DB.cart = DB.cart.filter(item => item.productId !== id);
        persistData();
        updateCartCount();
        renderProductManagement();
        alert('Produto excluído com sucesso.');
    }
};

const setupProductManagementListeners = () => {
    document.getElementById('product-form')?.addEventListener('submit', handleProductSubmit);
    document.getElementById('cancel-edit')?.addEventListener('click', () => {
        DB.currentEditingProduct = null;
        renderProductManagement();
    });

    document.querySelectorAll('.edit-product').forEach(btn => {
        btn.addEventListener('click', (e) => {
            handleEditProduct(parseInt(e.currentTarget.getAttribute('data-id')));
        });
    });

    document.querySelectorAll('.delete-product').forEach(btn => {
        btn.addEventListener('click', (e) => {
            handleDeleteProduct(parseInt(e.currentTarget.getAttribute('data-id')));
        });
    });
};


// --- 8. Inicialização ---

const init = () => {
    persistData(); 
    setupNavigation();
    updateUIForUser();
    updateCartCount();
    showPage('home');
    renderProductList(DB.products.filter(p => p.active));
};

window.addEventListener('load', init);
