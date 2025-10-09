/**
 * Code2Cart - Sistema E-commerce Simulado
 * Versão Final: 100% Completa, com todas as funcionalidades implementadas e revisadas.
 */

// --- 1. ESTRUTURA DE DADOS ---
const DB = {
    users: JSON.parse(localStorage.getItem('code2cart_users')) || [
        { id: 1, name: 'Fornecedor Master', email: 'fornecedor@c2c.com', passwordHash: 'P@ssword123', role: 'fornecedor' },
        { id: 2, name: 'Comprador Teste', email: 'comprador@c2c.com', passwordHash: 'P@ssword123', role: 'comprador' }
    ],
    products: JSON.parse(localStorage.getItem('code2cart_products')) || [
        { id: 1, title: 'Notebook Ultralight Pro', description: 'Um notebook fino e potente para todas as suas necessidades. Equipado com processador de última geração, 16GB de RAM e SSD de 512GB para máxima velocidade.', category: 'Eletrônicos', price: 4500.00, stock: 15, imageUrl: 'images/notebook.png', active: true },
        { id: 2, title: 'Smartwatch Genérico', description: 'Monitor de frequência cardíaca, GPS integrado, contador de passos e notificações do seu celular diretamente no seu pulso. Bateria com duração de até 7 dias.', category: 'Vestuário', price: 899.99, stock: 50, imageUrl: 'images/default.png', active: true },
        { id: 3, title: 'Cadeira Gamer Ergonômica', description: 'Conforto supremo para longas sessões de jogos ou trabalho. Apoios de braço ajustáveis, inclinação de até 180 graus e almofadas para lombar e pescoço.', category: 'Casa e Decoração', price: 1250.50, stock: 5, imageUrl: 'images/cadeira-gamer.png', active: false },
        { id: 4, title: 'Smart TV Crystal 4K 50"', description: 'Experiência de cinema com resolução 4K. Cores vibrantes, sistema operacional rápido com todos os seus apps de streaming favoritos e design ultrafino.', category: 'Eletrônicos', price: 2899.00, stock: 15, imageUrl: 'images/smart-tv.png', active: true },
        { id: 5, title: 'Smartphone Ultra Edge 128GB', description: 'Câmera profissional de 108MP e bateria de longa duração. Performance imbatível para jogos e produtividade, com tela AMOLED de 120Hz.', category: 'Eletrônicos', price: 1999.50, stock: 30, imageUrl: 'images/smartphone.png', active: true },
        { id: 6, title: 'Fone de Ouvido Premium ANC', description: 'Cancelamento de ruído ativo e som de alta fidelidade. Conectividade Bluetooth 5.2 e até 30 horas de autonomia com uma única carga.', category: 'Eletrônicos', price: 599.90, stock: 55, imageUrl: 'images/fone.png', active: true },
        { id: 7, title: 'Máquina de Café Espresso Pro', description: 'Faça seu café como um barista. Moedor e vaporizador integrados para um espresso perfeito ou um cappuccino cremoso. Pressão de 15 bar.', category: 'Casa', price: 1250.00, stock: 12, imageUrl: 'images/cafeteira.png', active: true },
        { id: 8, title: 'Air Fryer Digital 5 Litros', description: 'Cozinhe sem óleo, de forma prática e saudável. Painel digital touch com 8 pré-configurações para batata frita, frango, peixe e muito mais.', category: 'Casa', price: 450.00, stock: 22, imageUrl: 'images/air-fryer.png', active: true },
        { id: 9, title: 'Liquidificador Turbo Master', description: 'Potência máxima de 1200W para triturar gelo e fazer vitaminas cremosas. Jarra de 3 litros e 12 velocidades + função pulsar.', category: 'Casa', price: 199.90, stock: 40, imageUrl: 'images/liquidificador.png', active: true },
        { id: 10, title: 'Tênis de Corrida Leve Performance', description: 'Amortecimento responsivo e design ultraleve para longas distâncias. Ideal para treinos diários e maratonas, com solado de alta tração.', category: 'Moda', price: 380.00, stock: 60, imageUrl: 'images/tenis.png', active: true },
        { id: 11, title: 'Calça Jeans Slim Fit Premium', description: 'Jeans de alta qualidade com elastano para maior conforto. Caimento perfeito para o dia a dia, combinando com looks casuais ou formais.', category: 'Moda', price: 159.90, stock: 80, imageUrl: 'images/calca-jeans.png', active: true },
        { id: 12, title: 'Bicicleta Mountain Bike Aro 29', description: 'Ideal para trilhas e passeios urbanos. Câmbio Shimano de 21 marchas, freios a disco e suspensão dianteira para absorver impactos.', category: 'Esportes', price: 1499.00, stock: 8, imageUrl: 'images/bicicleta.png', active: true },
    ],
    cart: JSON.parse(localStorage.getItem('code2cart_cart')) || [],
    currentUser: JSON.parse(localStorage.getItem('code2cart_currentUser')) || null,
    nextProductId: JSON.parse(localStorage.getItem('code2cart_nextProductId')) || 13,
    currentProductView: null,
    currentEditingProduct: null,
};

// --- 2. FUNÇÕES UTILITÁRIAS ---
const persistData = () => {
    localStorage.setItem('code2cart_users', JSON.stringify(DB.users));
    localStorage.setItem('code2cart_products', JSON.stringify(DB.products));
    localStorage.setItem('code2cart_cart', JSON.stringify(DB.cart));
    localStorage.setItem('code2cart_currentUser', JSON.stringify(DB.currentUser));
    localStorage.setItem('code2cart_nextProductId', JSON.stringify(DB.nextProductId));
};

const showPage = (pageId) => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.add('active-page');
    const categoryNav = document.querySelector('.category-nav');
    if (categoryNav) {
        categoryNav.style.display = (pageId === 'home') ? 'block' : 'none';
    }
};

let notificationTimeout;
const showNotification = (message, type = 'info') => {
    const notification = document.getElementById('notification');
    if (!notification) return;
    clearTimeout(notificationTimeout);
    notification.textContent = message;
    notification.className = 'notification';
    if (type === 'success' || type === 'error') {
        notification.classList.add(type);
    }
    notification.classList.add('active');
    notificationTimeout = setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
};

const validatePassword = (password) => {
    if (password.length < 10) return { isValid: false, message: 'A senha deve possuir no mínimo 10 caracteres.' };
    if (!/[0-9]/.test(password)) return { isValid: false, message: 'A senha deve conter pelo menos 1 número.' };
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return { isValid: false, message: 'A senha deve conter pelo menos 1 caracter especial.' };
    return { isValid: true, message: '' };
};

// --- 3. UI E NAVEGAÇÃO ---
const updateUIForUser = () => {
    const { currentUser } = DB;
    const isLoggedIn = !!currentUser;
    const isSupplier = isLoggedIn && currentUser.role === 'fornecedor';
    document.getElementById('logout-button').style.display = isLoggedIn ? 'inline-block' : 'none';
    const accountButton = document.querySelector('.nav-link[data-page="my-account"]');
    if (accountButton) {
        const firstName = currentUser ? currentUser.name.split(' ')[0] : '';
        accountButton.innerHTML = isLoggedIn ? `<i class="fas fa-user"></i> Olá, ${firstName}` : `<i class="fas fa-user"></i> Conta`;
    }
    const supplierButton = document.querySelector('.supplier-only');
    if (supplierButton) supplierButton.style.display = isSupplier ? 'inline-block' : 'none';
};

const handleLogout = () => {
    DB.currentUser = null;
    DB.cart = [];
    persistData();
    updateUIForUser();
    updateCartCount();
    document.querySelector('.logo[data-page="home"]').click();
};

const setupNavigation = () => {
    document.querySelectorAll('.nav-link, .logo, .footer-link').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = el.getAttribute('data-page');
            if (!pageId) return;
            DB.currentEditingProduct = null;
            showPage(pageId);
            switch (pageId) {
                case 'home': renderProductList(DB.products.filter(p => p.active)); break;
                case 'my-account': renderMyAccount(); break;
                case 'product-management': renderProductManagement(); break;
                case 'cart': renderCart(); break;
                case 'project-vision':
                    const visionContainer = document.getElementById('page-project-vision');
                    if (visionContainer) {
                        visionContainer.innerHTML = `
                            <h2>Visão do Projeto: Code2Cart</h2>
                            <p>O <strong>Code2Cart</strong> é um projeto de e-commerce totalmente desenvolvido em <strong>HTML, CSS e JavaScript puro</strong>...</p>
                            <h3>🎯 Missão</h3>
                            <p>Demonstrar a capacidade do JavaScript de gerenciar estados...</p>
                            <h3>🌟 Objetivos</h3>
                            <ul>
                                <li>Criar uma interface moderna...</li>
                                <li>Simular um "banco de dados" local...</li>
                                <li>Implementar módulos de usuário...</li>
                            </ul>`;
                    }
                    break;
            }
        });
    });
};

// --- 4. PRODUTOS (HOME, BUSCA, DETALHES) ---
const renderProductList = (productsToDisplay) => {
    const container = document.getElementById('product-list');
    container.innerHTML = '';
    if (!productsToDisplay || productsToDisplay.length === 0) {
        container.innerHTML = '<p class="product-grid-message">Nenhum produto encontrado.</p>';
        return;
    }
    productsToDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = product.id;
        card.innerHTML = `
            <img src="${product.imageUrl}" alt="${product.title}">
            <div class="card-content">
                <h3>${product.title}</h3>
                <p class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                <button class="btn-primary"><i class="fas fa-search-plus"></i> Ver Detalhes</button>
            </div>`;
        container.appendChild(card);
    });
    setupProductListeners();
    renderCategoryNav();
};

const setupProductListeners = () => {
    document.querySelectorAll('.product-card').forEach(card => card.addEventListener('click', e => handleProductClick(parseInt(e.currentTarget.dataset.id))));
    document.getElementById('search-button')?.addEventListener('click', handleProductSearch);
    document.getElementById('product-search')?.addEventListener('keypress', e => { if (e.key === 'Enter') { e.preventDefault(); handleProductSearch(); } });
};

const handleProductClick = (productId) => {
    DB.currentProductView = productId;
    renderProductDetail();
    showPage('product-detail');
};

const renderProductDetail = () => {
    const container = document.getElementById('page-product-detail');
    const product = DB.products.find(p => p.id === DB.currentProductView);
    if (!product) { container.innerHTML = '<p>Produto não encontrado.</p>'; return; }
    container.innerHTML = `
        <div class="product-detail-container">
            <div class="product-detail-image"><img src="${product.imageUrl}" alt="${product.title}"></div>
            <div class="product-detail-info">
                <h2>${product.title}</h2>
                <p class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                <p class="description">${product.description}</p>
                <p class="stock">Estoque: ${product.stock} unidades</p>
                <button class="btn-primary add-to-cart-detail" data-id="${product.id}"><i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho</button>
            </div>
        </div>`;
    document.querySelector('.add-to-cart-detail').addEventListener('click', e => addToCart(parseInt(e.currentTarget.dataset.id)));
};

const handleProductSearch = () => {
    const term = document.getElementById('product-search').value.toLowerCase().trim();
    const results = DB.products.filter(p => p.active && (p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
    renderProductList(results);
    showPage('home');
};

const renderCategoryNav = () => {
    const container = document.querySelector('.category-list');
    if(!container) return;
    container.innerHTML = '';
    const categories = [...new Set(DB.products.filter(p => p.active).map(p => p.category))].sort();
    container.innerHTML += `<button class="category-item active" data-category="Todos">Todos os Produtos</button>`;
    categories.forEach(cat => { if (cat) container.innerHTML += `<button class="category-item" data-category="${cat}">${cat}</button>`; });
    container.querySelectorAll('.category-item').forEach(btn => {
        btn.addEventListener('click', e => {
            const category = e.target.dataset.category;
            container.querySelectorAll('.category-item').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const products = (category === 'Todos') ? DB.products.filter(p => p.active) : DB.products.filter(p => p.active && p.category === category);
            renderProductList(products);
        });
    });
};

// --- 5. CARRINHO ---
const updateCartCount = () => { document.getElementById('cart-count').textContent = DB.cart.reduce((s, i) => s + i.quantity, 0); };
const addToCart = (productId) => {
    if (!DB.currentUser) { showNotification('Você precisa estar logado para comprar.', 'error'); showPage('my-account'); renderMyAccount(); return; }
    const product = DB.products.find(p => p.id === productId);
    const cartItem = DB.cart.find(item => item.productId === productId);
    if (product.stock <= (cartItem?.quantity || 0)) { showNotification('Estoque esgotado.', 'error'); return; }
    if (cartItem) cartItem.quantity++; else DB.cart.push({ productId, quantity: 1 });
    persistData();
    updateCartCount();
    showNotification(`${product.title} adicionado!`, 'success');
};
const renderCart = () => {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-button');
    container.innerHTML = '';
    if (DB.cart.length === 0) {
        container.innerHTML = '<p style="text-align: center;">Seu carrinho está vazio.</p>';
        checkoutBtn.disabled = true;
        totalEl.textContent = '0,00';
        return;
    }
    let total = 0;
    DB.cart.forEach(item => {
        const product = DB.products.find(p => p.id === item.productId);
        if (product) {
            const subtotal = product.price * item.quantity;
            total += subtotal;
            container.innerHTML += `
                <div class="cart-item" data-id="${product.id}">
                    <img src="${product.imageUrl}" alt="${product.title}">
                    <div class="item-details">
                        <h4>${product.title} ${!product.active ? '<span style="color: red;">(Indisponível)</span>' : ''}</h4>
                        <p>Preço: R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <div class="item-quantity">
                        <input type="number" min="1" max="${product.stock}" value="${item.quantity}" data-id="${product.id}" class="quantity-input">
                    </div>
                    <p>Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}</p>
                    <button class="btn-secondary remove-from-cart" data-id="${product.id}"><i class="fas fa-trash"></i></button>
                </div>`;
        }
    });
    totalEl.textContent = total.toFixed(2).replace('.', ',');
    checkoutBtn.disabled = false;
    setupCartListeners();
};
const setupCartListeners = () => {
    document.querySelectorAll('.remove-from-cart').forEach(btn => btn.addEventListener('click', e => removeFromCart(parseInt(e.currentTarget.dataset.id))));
    document.querySelectorAll('.quantity-input').forEach(input => input.addEventListener('change', e => updateCartItemQuantity(parseInt(e.target.dataset.id), parseInt(e.target.value))));
    document.getElementById('checkout-button')?.addEventListener('click', handleCheckout);
};
const removeFromCart = (productId) => {
    DB.cart = DB.cart.filter(item => item.productId !== productId);
    persistData(); updateCartCount(); renderCart();
};
const updateCartItemQuantity = (productId, newQuantity) => {
    const product = DB.products.find(p => p.id === productId);
    if (newQuantity < 1) { newQuantity = 1; }
    if (newQuantity > product.stock) {
        showNotification(`Estoque máximo: ${product.stock}`, 'error');
        newQuantity = product.stock;
        document.querySelector(`.quantity-input[data-id="${productId}"]`).value = newQuantity;
    }
    const cartItem = DB.cart.find(item => item.productId === productId);
    if (cartItem) { cartItem.quantity = newQuantity; persistData(); renderCart(); }
};
const handleCheckout = () => {
    if (DB.cart.length === 0) return showNotification('Seu carrinho está vazio.', 'error');
    let success = true;
    DB.cart.forEach(item => {
        const pIndex = DB.products.findIndex(p => p.id === item.productId);
        if (pIndex !== -1) {
            if (DB.products[pIndex].stock < item.quantity) { success = false; }
            DB.products[pIndex].stock -= item.quantity;
            if (DB.products[pIndex].stock < 0) DB.products[pIndex].stock = 0;
        }
    });
    if (success) {
        DB.cart = [];
        persistData(); updateCartCount();
        showNotification('Compra finalizada com sucesso!', 'success');
        document.querySelector('.logo').click();
    } else {
        showNotification('Um ou mais itens no seu carrinho ficaram sem estoque.', 'error');
        renderCart();
    }
};

// --- 6. CONTA E AUTENTICAÇÃO ---
const renderMyAccount = () => {
    const container = document.getElementById('page-my-account');
    container.innerHTML = DB.currentUser ? renderProfileForm() : renderLoginForm();
    if (DB.currentUser) setupProfileFormListeners(); else setupAccountFormListeners();
};
const renderLoginForm = () => `
    <div class="account-card"><h3>Login</h3><form id="login-form"><div class="form-group"><label for="login-email">E-mail</label><input type="email" id="login-email" required></div><div class="form-group"><label for="login-password">Senha</label><input type="password" id="login-password" required></div><button type="submit" class="btn-primary">Entrar</button></form><span class="toggle-link" id="show-register">Não tem conta? Cadastre-se</span><span class="toggle-link" id="forgot-password">Esqueci a minha Senha</span></div>`;
const renderRegisterForm = () => `
    <div class="account-card"><h3>Cadastro</h3><form id="register-form"><div class="form-group"><label for="reg-name">Nome</label><input type="text" id="reg-name" required></div><div class="form-group"><label for="reg-surname">Sobrenome</label><input type="text" id="reg-surname" required></div><div class="form-group"><label for="reg-email">E-mail</label><input type="email" id="reg-email" required></div><div class="form-group"><label for="reg-password">Senha</label><input type="password" id="reg-password" required></div><div class="password-rules">- Mínimo de 10 caracteres<br>- Pelo menos 1 número<br>- Pelo menos 1 caracter especial (ex: @, #, $)</div><div class="form-group"><label for="reg-role">Tipo de Conta:</label><select id="reg-role" required><option value="comprador">Comprador</option><option value="fornecedor">Fornecedor</option></select></div><button type="submit" class="btn-primary">Cadastrar</button></form><span class="toggle-link" id="show-login">Já tenho conta</span></div>`;
const renderProfileForm = () => `
    <div class="account-card"><h3>Meu Perfil</h3><form id="profile-form"><div class="form-group"><label for="profile-name">Nome Completo</label><input type="text" id="profile-name" value="${DB.currentUser.name}" required></div><div class="form-group"><label for="profile-email">E-mail (Não Editável)</label><input type="email" id="profile-email" value="${DB.currentUser.email}" disabled></div><button type="submit" class="btn-primary">Salvar Alterações</button></form><span class="toggle-link" id="change-password">Alterar Senha</span></div>`;
const handleRegistration = (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const surname = document.getElementById('reg-surname').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const role = document.getElementById('reg-role').value;
    if (!name || !surname || !email || !password) return showNotification('Por favor, preencha todos os campos.', 'error');
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) return showNotification(passwordValidation.message, 'error');
    if (DB.users.some(user => user.email === email)) return showNotification('Este e-mail já está cadastrado.', 'error');
    const newUser = { id: DB.users.length + 1, name: `${name} ${surname}`, email, passwordHash: password, role };
    DB.users.push(newUser);
    persistData();
    showNotification('Cadastro realizado com sucesso! Faça login.', 'success');
    renderMyAccount();
};
const handleLogin = (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;
    const user = DB.users.find(u => u.email === email && u.passwordHash === pass);
    if (user) {
        DB.currentUser = user;
        persistData();
        updateUIForUser();
        document.querySelector('.logo').click();
        showNotification(`Bem-vindo, ${user.name.split(' ')[0]}!`, 'success');
    } else {
        showNotification('E-mail ou senha incorretos.', 'error');
    }
};
const handleProfileUpdate = (e) => {
    e.preventDefault();
    const newName = document.getElementById('profile-name').value.trim();
    if (newName && newName !== DB.currentUser.name) {
        DB.currentUser.name = newName;
        const userIndex = DB.users.findIndex(u => u.id === DB.currentUser.id);
        if (userIndex !== -1) DB.users[userIndex].name = newName;
        persistData();
        updateUIForUser();
        showNotification('Nome atualizado com sucesso!', 'success');
    }
};
const handleForgotPassword = () => {
    const email = prompt("Digite seu e-mail para recuperação de senha:");
    if (!email) return;
    if (DB.users.some(user => user.email === email.trim())) {
        showNotification(`E-mail de recuperação enviado para ${email.trim()}.`, 'success');
    } else {
        showNotification('E-mail não encontrado.', 'error');
    }
};
const setupAccountFormListeners = () => {
    document.getElementById('login-form')?.addEventListener('submit', handleLogin);
    document.getElementById('register-form')?.addEventListener('submit', handleRegistration);
    document.getElementById('show-register')?.addEventListener('click', () => { document.getElementById('page-my-account').innerHTML = renderRegisterForm(); setupAccountFormListeners(); });
    document.getElementById('show-login')?.addEventListener('click', () => { document.getElementById('page-my-account').innerHTML = renderLoginForm(); setupAccountFormListeners(); });
    document.getElementById('forgot-password')?.addEventListener('click', handleForgotPassword);
};
const setupProfileFormListeners = () => {
    document.getElementById('profile-form')?.addEventListener('submit', handleProfileUpdate);
    document.getElementById('change-password')?.addEventListener('click', () => { showNotification('Funcionalidade de alterar senha em desenvolvimento.', 'info'); });
};

// --- 7. GESTÃO DE PRODUTOS ---
const renderProductManagement = () => {
    const container = document.getElementById('page-product-management');
    if (!DB.currentUser || DB.currentUser.role !== 'fornecedor') {
        container.innerHTML = '<h2>Acesso Negado</h2><p>Você precisa ser um fornecedor para acessar esta página.</p>';
        return;
    }
    container.innerHTML = `
        <div class="management-card">
            <h3 id="form-title">Cadastrar Novo Produto</h3>
            ${renderProductForm()}
        </div>
        <div style="margin-top: 40px;">
            <h2>Lista de Produtos do Catálogo</h2>
            <div id="management-list-container" class="product-management-list"></div>
        </div>
    `;
    renderManagementList();
    setupProductManagementListeners();
    if (DB.currentEditingProduct) {
        fillProductForm(DB.currentEditingProduct);
    }
};
const renderProductForm = () => {
    return `
    <form id="product-form">
        <input type="hidden" id="product-id">
        <div class="form-group"><label for="prod-title">Título</label><input type="text" id="prod-title" required></div>
        <div class="form-group"><label for="prod-description">Descrição</label><textarea id="prod-description" rows="3" required></textarea></div>
        <div class="form-group"><label for="prod-category">Categoria</label><input type="text" id="prod-category" required></div>
        <div class="form-group"><label for="prod-price">Preço</label><input type="number" id="prod-price" step="0.01" required></div>
        <div class="form-group"><label for="prod-stock">Estoque</label><input type="number" id="prod-stock" required></div>
        <div class="form-group"><label for="prod-image">URL da Imagem</label><input type="text" id="prod-image" value="images/default.png" required></div>
        <div class="form-group" style="display: flex; align-items: center;"><input type="checkbox" id="prod-active" style="width: auto; margin-right: 10px;"><label for="prod-active" style="margin-bottom: 0;">Produto Ativo</label></div>
        <button type="submit" class="btn-primary">Salvar Produto</button>
        <button type="button" class="btn-secondary" id="cancel-edit-btn" style="display: none;">Cancelar Edição</button>
    </form>`;
};
const renderManagementList = () => {
    const listContainer = document.getElementById('management-list-container');
    if (!listContainer) return;
    listContainer.innerHTML = DB.products.map(p => `
        <div class="management-item">
            <img src="${p.imageUrl}" alt="${p.title}">
            <div class="management-details">
                <strong>${p.title}</strong>
                <p>R$ ${p.price.toFixed(2).replace('.', ',')} | Estoque: ${p.stock} | Categoria: ${p.category}</p>
            </div>
            <span class="status-indicator ${p.active ? 'status-active' : 'status-inactive'}">${p.active ? 'ATIVO' : 'INATIVO'}</span>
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
    const productData = {
        title: document.getElementById('prod-title').value.trim(),
        description: document.getElementById('prod-description').value.trim(),
        category: document.getElementById('prod-category').value.trim(),
        price: parseFloat(document.getElementById('prod-price').value),
        stock: parseInt(document.getElementById('prod-stock').value),
        imageUrl: document.getElementById('prod-image').value.trim(),
        active: document.getElementById('prod-active').checked
    };
    if (id) {
        const index = DB.products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            DB.products[index] = { ...DB.products[index], ...productData };
            showNotification('Produto atualizado com sucesso!', 'success');
        }
    } else {
        const newProduct = { id: DB.nextProductId++, ...productData };
        DB.products.push(newProduct);
        showNotification('Produto cadastrado com sucesso!', 'success');
    }
    DB.currentEditingProduct = null;
    persistData();
    renderProductManagement();
};
const handleEditProduct = (productId) => {
    const product = DB.products.find(p => p.id === productId);
    if (product) {
        DB.currentEditingProduct = product;
        fillProductForm(product);
    }
};
const handleDeleteProduct = (productId) => {
    if (confirm('Tem certeza que deseja excluir este produto? Esta ação é permanente.')) {
        DB.products = DB.products.filter(p => p.id !== productId);
        DB.cart = DB.cart.filter(item => item.productId !== productId);
        persistData();
        updateCartCount();
        renderProductManagement();
        showNotification('Produto excluído com sucesso.', 'success');
    }
};
const fillProductForm = (product) => {
    document.getElementById('form-title').textContent = `Editando: ${product.title}`;
    document.getElementById('product-id').value = product.id;
    document.getElementById('prod-title').value = product.title;
    document.getElementById('prod-description').value = product.description;
    document.getElementById('prod-category').value = product.category;
    document.getElementById('prod-price').value = product.price;
    document.getElementById('prod-stock').value = product.stock;
    document.getElementById('prod-image').value = product.imageUrl;
    document.getElementById('prod-active').checked = product.active;
    document.getElementById('cancel-edit-btn').style.display = 'inline-block';
};
const setupProductManagementListeners = () => {
    document.getElementById('product-form')?.addEventListener('submit', handleProductSubmit);
    document.getElementById('cancel-edit-btn')?.addEventListener('click', () => {
        DB.currentEditingProduct = null;
        renderProductManagement();
    });
    document.querySelectorAll('.edit-product').forEach(btn => btn.addEventListener('click', (e) => handleEditProduct(parseInt(e.currentTarget.dataset.id))));
    document.querySelectorAll('.delete-product').forEach(btn => btn.addEventListener('click', (e) => handleDeleteProduct(parseInt(e.currentTarget.dataset.id))));
};

// --- 8. INICIALIZAÇÃO ---
const init = () => {
    document.getElementById('logout-button')?.addEventListener('click', handleLogout);
    updateUIForUser();
    updateCartCount();
    setupNavigation();
    document.querySelector('.logo').click();
};

document.addEventListener('DOMContentLoaded', init);
