# Code2Cart 🛒

![Status do Deploy](https://github.com/DiegoSander/Code2Cart/actions/workflows/pages/pages-build-deployment/badge.svg)

Code2Cart é um projeto de simulação de e-commerce front-end, construído do zero utilizando apenas tecnologias web essenciais: **HTML5**, **CSS3** e **JavaScript puro (ES6+)**. 

O objetivo é demonstrar a criação de um sistema interativo e dinâmico sem o uso de frameworks ou bibliotecas complexas, gerenciando todo o estado e os dados de um "banco de dados" (simulado via `localStorage`) inteiramente no lado do cliente.

---

## 🚀 Demonstração Ao Vivo

Você pode acessar a versão publicada do projeto através do GitHub Pages:

**[https://diegosander.github.io/Code2Cart/](https://diegosander.github.io/Code2Cart/)**

---

## ✨ Funcionalidades Implementadas

O projeto simula um e-commerce completo com os seguintes módulos:

#### 🛍️ **Vitrine e Produtos**
- **Listagem Dinâmica:** Exibição dos produtos disponíveis em um grid responsivo.
- **Página de Detalhes:** Rota para uma página dedicada com informações completas de cada produto.
- **Busca Funcional:** Campo de busca que filtra produtos por nome, descrição e categoria.
- **Filtro por Categoria:** Barra de categorias gerada dinamicamente para filtrar a vitrine.

#### 👤 **Usuários e Autenticação**
- **Cadastro de Usuários:** Formulário para registro de "Compradores" ou "Fornecedores".
- **Validação de Senha:** Regras de segurança para criação de senhas (tamanho, números, caracteres especiais).
- **Sistema de Login:** Autenticação de usuários para acesso ao sistema.
- **Página de Perfil:** Área para o usuário logado visualizar seus dados.
- **Controle de Acesso:** Funções como adicionar ao carrinho e gestão de produtos são restritas a usuários logados.
- **Persistência de Sessão:** O usuário continua logado mesmo após recarregar a página.

#### 🛒 **Carrinho de Compras**
- **Adição e Remoção de Itens:** Funcionalidade completa para gerenciar os produtos no carrinho.
- **Ajuste de Quantidade:** Permite alterar a quantidade de cada item diretamente no carrinho.
- **Cálculo de Total:** O subtotal de cada item e o total da compra são calculados em tempo real.
- **Simulação de Checkout:** Botão para finalizar a compra que limpa o carrinho e simula a baixa no estoque.

#### 🛠️ **Gestão de Produtos (Para Fornecedores)**
- **Acesso Restrito:** Página visível apenas para usuários com perfil de "Fornecedor".
- **CRUD de Produtos:**
    - **Criar:** Formulário para cadastrar novos produtos no catálogo.
    - **Listar:** Visualização de todos os produtos do sistema (ativos e inativos).
    - **Editar:** Botão para carregar os dados de um produto no formulário e permitir a edição.
    - **Excluir:** Botão para remover permanentemente um produto do catálogo.

#### 🎨 **Interface e Experiência do Usuário**
- **Sistema de Notificação:** Mensagens de sucesso e erro customizadas e não-bloqueantes.
- **SPA (Single-Page Application):** Navegação fluida sem recarregamento da página.
- **Layout Responsivo:** A interface se adapta a diferentes tamanhos de tela.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5**
* **CSS3** (com Variáveis, Grid Layout e Flexbox)
* **JavaScript (ES6+)** (Vanilla JS, sem frameworks)
* **Font Awesome** (para os ícones)
* **Git & GitHub** (para versionamento)
* **GitHub Pages** (para deploy e publicação)

---

## 🚀 Como Executar Localmente

```bash
# 1. Clone o repositório
git clone [https://github.com/DiegoSander/Code2Cart.git](https://github.com/DiegoSander/Code2Cart.git)

# 2. Navegue até a pasta do projeto
cd Code2Cart

# 3. Abra o arquivo `index.html` no seu navegador de preferência.
