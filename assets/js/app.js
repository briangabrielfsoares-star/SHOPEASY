const STORAGE_KEY = "importaFacilMarketplaceDataV2";
const SESSION_KEY = "importaFacilCurrentUserV2";

const categories = ["Todos", "Tecnologia", "Casa", "Moda", "Beleza", "Acessórios", "Games"];

const initialData = {
  sellers: [
    {
      id: "seller-tech-prime",
      name: "Tech Prime Imports",
      email: "vendedor@importafacil.com",
      password: "vend123",
      category: "Tecnologia",
      status: "active",
      note: "Vendedor verificado com foco em gadgets importados."
    },
    {
      id: "seller-style-wave",
      name: "Style Wave",
      email: "style@importafacil.com",
      password: "vend123",
      category: "Moda",
      status: "active",
      note: "Moda, acessórios e achadinhos importados."
    },
    {
      id: "seller-home-plus",
      name: "Home Plus Global",
      email: "home@importafacil.com",
      password: "vend123",
      category: "Casa",
      status: "paused",
      note: "Pausado para mostrar controle de status no admin."
    }
  ],
  admins: [
    {
      id: "admin-master",
      name: "Admin Geral",
      email: "admin@importafacil.com",
      password: "admin123",
      role: "admin"
    }
  ],
  products: [
    {
      id: "prd-001",
      sellerId: "seller-tech-prime",
      name: "Smartwatch Pro Importado",
      price: 189.9,
      oldPrice: 259.9,
      category: "Tecnologia",
      emoji: "⌚",
      description: "Tela nítida, bateria duradoura e visual premium para o dia a dia.",
      guarantee: "Garantia de qualidade",
      status: "active"
    },
    {
      id: "prd-002",
      sellerId: "seller-tech-prime",
      name: "Fone Bluetooth Air Bass",
      price: 89.9,
      oldPrice: 139.9,
      category: "Tecnologia",
      emoji: "🎧",
      description: "Som limpo, estojo compacto e conexão rápida para música e chamadas.",
      guarantee: "Produto testado",
      status: "active"
    },
    {
      id: "prd-003",
      sellerId: "seller-style-wave",
      name: "Bolsa Crossbody Urbana",
      price: 119.9,
      oldPrice: 179.9,
      category: "Moda",
      emoji: "👜",
      description: "Design moderno, acabamento reforçado e espaço interno inteligente.",
      guarantee: "Importado original",
      status: "active"
    },
    {
      id: "prd-004",
      sellerId: "seller-style-wave",
      name: "Óculos Street Vision",
      price: 69.9,
      oldPrice: 109.9,
      category: "Acessórios",
      emoji: "🕶️",
      description: "Estilo casual com proteção e acabamento elegante sem exagero.",
      guarantee: "Vendedor verificado",
      status: "active"
    },
    {
      id: "prd-005",
      sellerId: "seller-home-plus",
      name: "Mini Luminária Smart",
      price: 74.9,
      oldPrice: 99.9,
      category: "Casa",
      emoji: "💡",
      description: "Iluminação agradável para mesa, quarto ou setup de estudos.",
      guarantee: "Garantia de qualidade",
      status: "paused"
    },
    {
      id: "prd-006",
      sellerId: "seller-tech-prime",
      name: "Controle Mobile Gamer",
      price: 149.9,
      oldPrice: 219.9,
      category: "Games",
      emoji: "🎮",
      description: "Mais precisão no celular com pegada confortável e visual moderno.",
      guarantee: "Produto testado",
      status: "active"
    },
    {
      id: "prd-007",
      sellerId: "seller-style-wave",
      name: "Kit Skin Care Travel",
      price: 54.9,
      oldPrice: 79.9,
      category: "Beleza",
      emoji: "🧴",
      description: "Kit compacto para organizar cuidados pessoais em viagens e rotina.",
      guarantee: "Garantia de qualidade",
      status: "active"
    },
    {
      id: "prd-008",
      sellerId: "seller-tech-prime",
      name: "Carregador Turbo Compact",
      price: 49.9,
      oldPrice: 69.9,
      category: "Tecnologia",
      emoji: "🔌",
      description: "Carregamento rápido em formato pequeno para levar na mochila.",
      guarantee: "Vendedor verificado",
      status: "active"
    }
  ]
};

let data = loadData();
let currentUser = loadSession();
let activeCategory = "Todos";
let dashboardProductFilter = "";
let dashboardSellerFilter = "";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const elements = {
  storeView: $("#storeView"),
  dashboardView: $("#dashboardView"),
  productsGrid: $("#productsGrid"),
  emptyState: $("#emptyState"),
  categoryFilters: $("#categoryFilters"),
  searchInput: $("#searchInput"),
  clearSearchBtn: $("#clearSearchBtn"),
  openLoginBtn: $("#openLoginBtn"),
  openSellerLoginBtn: $("#openSellerLoginBtn"),
  openDashboardBtn: $("#openDashboardBtn"),
  logoutBtn: $("#logoutBtn"),
  backToStoreBtn: $("#backToStoreBtn"),
  loginModal: $("#loginModal"),
  loginForm: $("#loginForm"),
  loginEmail: $("#loginEmail"),
  loginPassword: $("#loginPassword"),
  closeLoginBtn: $("#closeLoginBtn"),
  closeLoginBackdrop: $("#closeLoginBackdrop"),
  dashboardRoleLabel: $("#dashboardRoleLabel"),
  dashboardTitle: $("#dashboardTitle"),
  dashboardSubtitle: $("#dashboardSubtitle"),
  productForm: $("#productForm"),
  productFormTitle: $("#productFormTitle"),
  productId: $("#productId"),
  productName: $("#productName"),
  productPrice: $("#productPrice"),
  productOldPrice: $("#productOldPrice"),
  productCategory: $("#productCategory"),
  productSeller: $("#productSeller"),
  productEmoji: $("#productEmoji"),
  productDescription: $("#productDescription"),
  productGuarantee: $("#productGuarantee"),
  productStatus: $("#productStatus"),
  resetProductFormBtn: $("#resetProductFormBtn"),
  dashboardProductSearch: $("#dashboardProductSearch"),
  dashboardProductsTable: $("#dashboardProductsTable"),
  productsCountLabel: $("#productsCountLabel"),
  sellerForm: $("#sellerForm"),
  sellerFormTitle: $("#sellerFormTitle"),
  sellerId: $("#sellerId"),
  sellerName: $("#sellerName"),
  sellerEmail: $("#sellerEmail"),
  sellerPassword: $("#sellerPassword"),
  sellerCategory: $("#sellerCategory"),
  sellerStatus: $("#sellerStatus"),
  sellerNote: $("#sellerNote"),
  resetSellerFormBtn: $("#resetSellerFormBtn"),
  dashboardSellerSearch: $("#dashboardSellerSearch"),
  dashboardSellersTable: $("#dashboardSellersTable"),
  sellersCountLabel: $("#sellersCountLabel"),
  metricProducts: $("#metricProducts"),
  metricActiveSellers: $("#metricActiveSellers"),
  metricActiveProducts: $("#metricActiveProducts"),
  resetDemoDataBtn: $("#resetDemoDataBtn"),
  toast: $("#toast")
};

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(initialData);
  try {
    const parsed = JSON.parse(stored);
    return {
      sellers: parsed.sellers || [],
      admins: parsed.admins || initialData.admins,
      products: parsed.products || []
    };
  } catch (error) {
    return structuredClone(initialData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadSession() {
  const stored = localStorage.getItem(SESSION_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch (error) {
    return null;
  }
}

function saveSession(user) {
  currentUser = user;
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
  updateAuthUi();
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function money(value) {
  return Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getSeller(sellerId) {
  return data.sellers.find((seller) => seller.id === sellerId);
}

function getVisibleProductsForStore() {
  const query = elements.searchInput.value.trim().toLowerCase();
  return data.products.filter((product) => {
    const seller = getSeller(product.sellerId);
    const sellerActive = seller?.status === "active";
    const productActive = product.status === "active";
    const categoryMatch = activeCategory === "Todos" || product.category === activeCategory;
    const queryMatch = !query || [product.name, product.description, product.category, seller?.name, product.guarantee]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
    return sellerActive && productActive && categoryMatch && queryMatch;
  });
}

function getDashboardProducts() {
  const query = dashboardProductFilter.trim().toLowerCase();
  let products = data.products;

  if (currentUser?.role === "seller") {
    products = products.filter((product) => product.sellerId === currentUser.id);
  }

  if (query) {
    products = products.filter((product) => {
      const seller = getSeller(product.sellerId);
      return [product.name, product.description, product.category, seller?.name, product.guarantee]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query));
    });
  }

  return products;
}

function renderCategoryFilters() {
  elements.categoryFilters.innerHTML = categories.map((category) => `
    <button class="pill ${category === activeCategory ? "active" : ""}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
  `).join("");
}

function renderStore() {
  const products = getVisibleProductsForStore();
  elements.productsGrid.innerHTML = products.map((product) => {
    const seller = getSeller(product.sellerId);
    return `
      <article class="product-card">
        <div class="product-image">${escapeHtml(product.emoji || "📦")}</div>
        <div class="product-body">
          <div class="product-tags">
            <span>${escapeHtml(product.guarantee)}</span>
            <span>${escapeHtml(product.category)}</span>
          </div>
          <h3>${escapeHtml(product.name)}</h3>
          <p>${escapeHtml(product.description)}</p>
          <div class="card-meta">
            <div class="card-price">
              <strong>${money(product.price)}</strong>
              ${product.oldPrice ? `<small>${money(product.oldPrice)}</small>` : ""}
            </div>
            <button class="cart-btn" data-cart-product="${product.id}" title="Adicionar ao carrinho">+</button>
          </div>
          <div class="seller-name">Vendido por ${escapeHtml(seller?.name || "Vendedor")}</div>
        </div>
      </article>
    `;
  }).join("");

  elements.emptyState.classList.toggle("hidden", products.length > 0);
}

function renderProductCategoryOptions() {
  const options = categories.filter((category) => category !== "Todos");
  elements.productCategory.innerHTML = options.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("");
  elements.sellerCategory.innerHTML = options.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("");
}

function renderProductSellerOptions() {
  const activeSellers = data.sellers.filter((seller) => seller.status === "active");
  elements.productSeller.innerHTML = activeSellers.map((seller) => `
    <option value="${seller.id}">${escapeHtml(seller.name)} — ${escapeHtml(seller.email)}</option>
  `).join("");
}

function renderDashboardProducts() {
  if (!currentUser) return;

  const products = getDashboardProducts();
  elements.productsCountLabel.textContent = `${products.length} produto${products.length === 1 ? "" : "s"}`;
  elements.dashboardProductsTable.innerHTML = products.map((product) => {
    const seller = getSeller(product.sellerId);
    const ownerLabel = seller ? seller.name : "Sem vendedor";
    const disabledDelete = currentUser.role === "seller" && product.sellerId !== currentUser.id;

    return `
      <tr>
        <td>
          <div class="table-product">
            <span class="table-emoji">${escapeHtml(product.emoji || "📦")}</span>
            <span>${escapeHtml(product.name)}<small>${escapeHtml(product.category)} • ${escapeHtml(product.guarantee)}</small></span>
          </div>
        </td>
        <td>${money(product.price)}</td>
        <td>${escapeHtml(ownerLabel)}</td>
        <td><span class="status ${product.status}">${product.status === "active" ? "Ativo" : "Pausado"}</span></td>
        <td>
          <div class="action-row">
            <button class="icon-btn" data-edit-product="${product.id}">Editar</button>
            <button class="icon-btn" data-toggle-product="${product.id}">${product.status === "active" ? "Pausar" : "Ativar"}</button>
            <button class="icon-btn danger" data-delete-product="${product.id}" ${disabledDelete ? "disabled" : ""}>Excluir</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if (!products.length) {
    elements.dashboardProductsTable.innerHTML = `<tr><td colspan="5">Nenhum produto encontrado.</td></tr>`;
  }
}

function renderDashboardSellers() {
  if (currentUser?.role !== "admin") return;
  const query = dashboardSellerFilter.trim().toLowerCase();
  const sellers = data.sellers.filter((seller) => {
    if (!query) return true;
    return [seller.name, seller.email, seller.category, seller.note]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
  });

  elements.sellersCountLabel.textContent = `${sellers.length} vendedor${sellers.length === 1 ? "" : "es"}`;
  elements.dashboardSellersTable.innerHTML = sellers.map((seller) => {
    const totalProducts = data.products.filter((product) => product.sellerId === seller.id).length;
    return `
      <tr>
        <td>
          <div class="table-product">
            <span class="table-emoji">🏪</span>
            <span>${escapeHtml(seller.name)}<small>${escapeHtml(seller.category)} • ${escapeHtml(seller.note || "Sem observação")}</small></span>
          </div>
        </td>
        <td>${escapeHtml(seller.email)}</td>
        <td>${totalProducts}</td>
        <td><span class="status ${seller.status}">${seller.status === "active" ? "Ativo" : "Pausado"}</span></td>
        <td>
          <div class="action-row">
            <button class="icon-btn" data-edit-seller="${seller.id}">Editar</button>
            <button class="icon-btn" data-toggle-seller="${seller.id}">${seller.status === "active" ? "Pausar" : "Ativar"}</button>
            <button class="icon-btn danger" data-delete-seller="${seller.id}">Excluir</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  if (!sellers.length) {
    elements.dashboardSellersTable.innerHTML = `<tr><td colspan="5">Nenhum vendedor encontrado.</td></tr>`;
  }
}

function renderMetrics() {
  if (currentUser?.role !== "admin") return;
  elements.metricProducts.textContent = data.products.length;
  elements.metricActiveSellers.textContent = data.sellers.filter((seller) => seller.status === "active").length;
  elements.metricActiveProducts.textContent = data.products.filter((product) => product.status === "active").length;
}

function renderDashboard() {
  if (!currentUser) return;

  const isAdmin = currentUser.role === "admin";
  elements.dashboardRoleLabel.textContent = isAdmin ? "painel admin" : "painel do vendedor";
  elements.dashboardTitle.textContent = isAdmin ? "Admin Geral" : currentUser.name;
  elements.dashboardSubtitle.textContent = isAdmin
    ? "Você pode alterar produtos de todos os vendedores e gerenciar vendedores."
    : "Você só pode alterar os produtos da sua própria loja.";

  $$(".admin-only").forEach((node) => node.classList.toggle("hidden", !isAdmin));

  if (!isAdmin && !$("#productsPanel").classList.contains("active")) {
    activateTab("productsPanel");
  }

  renderProductSellerOptions();
  renderDashboardProducts();
  renderDashboardSellers();
  renderMetrics();
}

function renderAll() {
  renderCategoryFilters();
  renderProductCategoryOptions();
  renderProductSellerOptions();
  renderStore();
  renderDashboard();
}

function updateAuthUi() {
  const logged = Boolean(currentUser);
  elements.openLoginBtn.classList.toggle("hidden", logged);
  elements.openDashboardBtn.classList.toggle("hidden", !logged);
  elements.logoutBtn.classList.toggle("hidden", !logged);
  if (logged) elements.openDashboardBtn.textContent = currentUser.role === "admin" ? "Painel Admin" : "Painel Vendedor";
}

function showStore() {
  elements.storeView.classList.remove("hidden");
  elements.dashboardView.classList.add("hidden");
  window.location.hash = "loja";
}

function showDashboard() {
  if (!currentUser) {
    openLogin();
    return;
  }
  elements.storeView.classList.add("hidden");
  elements.dashboardView.classList.remove("hidden");
  renderDashboard();
  window.location.hash = "painel";
}

function openLogin(email = "") {
  elements.loginModal.classList.remove("hidden");
  if (email) elements.loginEmail.value = email;
  setTimeout(() => elements.loginEmail.focus(), 30);
}

function closeLogin() {
  elements.loginModal.classList.add("hidden");
}

function notify(message) {
  elements.toast.textContent = message;
  elements.toast.classList.remove("hidden");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => elements.toast.classList.add("hidden"), 2600);
}

function activateTab(tabId) {
  $$(".tab-btn").forEach((button) => button.classList.toggle("active", button.dataset.tab === tabId));
  $$(".panel").forEach((panel) => panel.classList.toggle("active", panel.id === tabId));
}

function resetProductForm() {
  elements.productForm.reset();
  elements.productId.value = "";
  elements.productEmoji.value = "📦";
  elements.productStatus.value = "active";
  elements.productGuarantee.value = "Garantia de qualidade";
  elements.productFormTitle.textContent = "Adicionar produto";
  if (currentUser?.role === "seller") {
    elements.productSeller.value = currentUser.id;
  } else if (data.sellers[0]) {
    const activeSeller = data.sellers.find((seller) => seller.status === "active") || data.sellers[0];
    elements.productSeller.value = activeSeller.id;
  }
}

function resetSellerForm() {
  elements.sellerForm.reset();
  elements.sellerId.value = "";
  elements.sellerStatus.value = "active";
  elements.sellerFormTitle.textContent = "Cadastrar vendedor";
}

function submitProduct(event) {
  event.preventDefault();
  if (!currentUser) return;

  const isAdmin = currentUser.role === "admin";
  const id = elements.productId.value || uid("prd");
  const existing = data.products.find((product) => product.id === id);
  const sellerId = isAdmin ? elements.productSeller.value : currentUser.id;
  const seller = getSeller(sellerId);

  if (!seller) {
    notify("Cadastre um vendedor ativo antes de criar produtos.");
    return;
  }

  if (!isAdmin && existing && existing.sellerId !== currentUser.id) {
    notify("Você não pode editar produto de outro vendedor.");
    return;
  }

  const product = {
    id,
    sellerId,
    name: elements.productName.value.trim(),
    price: Number(elements.productPrice.value),
    oldPrice: elements.productOldPrice.value ? Number(elements.productOldPrice.value) : null,
    category: elements.productCategory.value,
    emoji: elements.productEmoji.value.trim() || "📦",
    description: elements.productDescription.value.trim(),
    guarantee: elements.productGuarantee.value,
    status: elements.productStatus.value
  };

  if (!existing) data.products.unshift(product);
  else Object.assign(existing, product);

  saveData();
  resetProductForm();
  renderAll();
  notify(existing ? "Produto atualizado." : "Produto criado.");
}

function submitSeller(event) {
  event.preventDefault();
  if (currentUser?.role !== "admin") return;

  const id = elements.sellerId.value || uid("seller");
  const existing = data.sellers.find((seller) => seller.id === id);
  const email = elements.sellerEmail.value.trim().toLowerCase();
  const duplicate = data.sellers.find((seller) => seller.email.toLowerCase() === email && seller.id !== id);

  if (duplicate) {
    notify("Já existe um vendedor com esse e-mail.");
    return;
  }

  if (!existing && !elements.sellerPassword.value.trim()) {
    notify("Defina uma senha para o novo vendedor.");
    return;
  }

  const seller = {
    id,
    name: elements.sellerName.value.trim(),
    email,
    password: elements.sellerPassword.value.trim() || existing?.password || "vend123",
    category: elements.sellerCategory.value,
    status: elements.sellerStatus.value,
    note: elements.sellerNote.value.trim()
  };

  if (!existing) data.sellers.unshift(seller);
  else Object.assign(existing, seller);

  saveData();
  resetSellerForm();
  renderAll();
  notify(existing ? "Vendedor atualizado." : "Vendedor cadastrado.");
}

function editProduct(productId) {
  const product = data.products.find((item) => item.id === productId);
  if (!product) return;
  if (currentUser.role === "seller" && product.sellerId !== currentUser.id) {
    notify("Você não pode editar produto de outro vendedor.");
    return;
  }

  activateTab("productsPanel");
  elements.productId.value = product.id;
  elements.productName.value = product.name;
  elements.productPrice.value = product.price;
  elements.productOldPrice.value = product.oldPrice || "";
  elements.productCategory.value = product.category;
  elements.productSeller.value = product.sellerId;
  elements.productEmoji.value = product.emoji || "📦";
  elements.productDescription.value = product.description;
  elements.productGuarantee.value = product.guarantee;
  elements.productStatus.value = product.status;
  elements.productFormTitle.textContent = "Editar produto";
  elements.productForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleProduct(productId) {
  const product = data.products.find((item) => item.id === productId);
  if (!product) return;
  if (currentUser.role === "seller" && product.sellerId !== currentUser.id) {
    notify("Você não pode alterar produto de outro vendedor.");
    return;
  }
  product.status = product.status === "active" ? "paused" : "active";
  saveData();
  renderAll();
  notify(product.status === "active" ? "Produto ativado." : "Produto pausado.");
}

function deleteProduct(productId) {
  const product = data.products.find((item) => item.id === productId);
  if (!product) return;
  if (currentUser.role === "seller" && product.sellerId !== currentUser.id) {
    notify("Você não pode excluir produto de outro vendedor.");
    return;
  }
  const ok = confirm(`Excluir o produto "${product.name}"?`);
  if (!ok) return;
  data.products = data.products.filter((item) => item.id !== productId);
  saveData();
  resetProductForm();
  renderAll();
  notify("Produto excluído.");
}

function editSeller(sellerId) {
  const seller = data.sellers.find((item) => item.id === sellerId);
  if (!seller || currentUser?.role !== "admin") return;
  activateTab("sellersPanel");
  elements.sellerId.value = seller.id;
  elements.sellerName.value = seller.name;
  elements.sellerEmail.value = seller.email;
  elements.sellerPassword.value = "";
  elements.sellerCategory.value = seller.category;
  elements.sellerStatus.value = seller.status;
  elements.sellerNote.value = seller.note || "";
  elements.sellerFormTitle.textContent = "Editar vendedor";
  elements.sellerForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleSeller(sellerId) {
  const seller = data.sellers.find((item) => item.id === sellerId);
  if (!seller || currentUser?.role !== "admin") return;
  seller.status = seller.status === "active" ? "paused" : "active";
  saveData();
  renderAll();
  notify(seller.status === "active" ? "Vendedor ativado." : "Vendedor pausado.");
}

function deleteSeller(sellerId) {
  const seller = data.sellers.find((item) => item.id === sellerId);
  if (!seller || currentUser?.role !== "admin") return;

  const totalProducts = data.products.filter((product) => product.sellerId === sellerId).length;
  const ok = confirm(`Excluir o vendedor "${seller.name}"? Isso também remove ${totalProducts} produto(s) dele da demo.`);
  if (!ok) return;

  data.sellers = data.sellers.filter((item) => item.id !== sellerId);
  data.products = data.products.filter((product) => product.sellerId !== sellerId);
  saveData();
  resetSellerForm();
  renderAll();
  notify("Vendedor e produtos dele foram excluídos.");
}

function handleLogin(event) {
  event.preventDefault();
  const email = elements.loginEmail.value.trim().toLowerCase();
  const password = elements.loginPassword.value;
  const admin = data.admins.find((item) => item.email.toLowerCase() === email && item.password === password);

  if (admin) {
    saveSession({ id: admin.id, name: admin.name, email: admin.email, role: "admin" });
    closeLogin();
    renderAll();
    showDashboard();
    notify("Bem-vindo ao painel admin.");
    return;
  }

  const seller = data.sellers.find((item) => item.email.toLowerCase() === email && item.password === password);
  if (seller) {
    if (seller.status !== "active") {
      notify("Este vendedor está pausado pelo admin.");
      return;
    }
    saveSession({ id: seller.id, name: seller.name, email: seller.email, role: "seller" });
    closeLogin();
    renderAll();
    showDashboard();
    notify("Bem-vindo ao painel do vendedor.");
    return;
  }

  notify("E-mail ou senha inválidos.");
}

function bindEvents() {
  elements.searchInput.addEventListener("input", renderStore);
  elements.clearSearchBtn.addEventListener("click", () => {
    elements.searchInput.value = "";
    renderStore();
  });

  elements.categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategoryFilters();
    renderStore();
  });

  document.addEventListener("click", (event) => {
    const scrollButton = event.target.closest("[data-scroll]");
    if (scrollButton) {
      const target = document.getElementById(scrollButton.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const cartButton = event.target.closest("[data-cart-product]");
    if (cartButton) {
      notify("Carrinho demo: próximo passo seria ligar checkout e pagamento.");
    }
  });

  elements.openLoginBtn.addEventListener("click", () => openLogin());
  elements.openSellerLoginBtn.addEventListener("click", () => openLogin("vendedor@importafacil.com"));
  elements.openDashboardBtn.addEventListener("click", showDashboard);
  elements.logoutBtn.addEventListener("click", () => {
    saveSession(null);
    showStore();
    notify("Você saiu da conta.");
  });
  elements.backToStoreBtn.addEventListener("click", showStore);
  elements.closeLoginBtn.addEventListener("click", closeLogin);
  elements.closeLoginBackdrop.addEventListener("click", closeLogin);
  elements.loginForm.addEventListener("submit", handleLogin);

  $$("[data-demo]").forEach((button) => {
    button.addEventListener("click", () => {
      const demo = button.dataset.demo;
      if (demo === "admin") {
        elements.loginEmail.value = "admin@importafacil.com";
        elements.loginPassword.value = "admin123";
      }
      if (demo === "seller1") {
        elements.loginEmail.value = "vendedor@importafacil.com";
        elements.loginPassword.value = "vend123";
      }
      if (demo === "seller2") {
        elements.loginEmail.value = "style@importafacil.com";
        elements.loginPassword.value = "vend123";
      }
    });
  });

  $$(".tab-btn").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("admin-only") && currentUser?.role !== "admin") return;
      activateTab(button.dataset.tab);
    });
  });

  elements.productForm.addEventListener("submit", submitProduct);
  elements.resetProductFormBtn.addEventListener("click", resetProductForm);
  elements.dashboardProductSearch.addEventListener("input", (event) => {
    dashboardProductFilter = event.target.value;
    renderDashboardProducts();
  });
  elements.dashboardProductsTable.addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-product]");
    const toggle = event.target.closest("[data-toggle-product]");
    const del = event.target.closest("[data-delete-product]");
    if (edit) editProduct(edit.dataset.editProduct);
    if (toggle) toggleProduct(toggle.dataset.toggleProduct);
    if (del) deleteProduct(del.dataset.deleteProduct);
  });

  elements.sellerForm.addEventListener("submit", submitSeller);
  elements.resetSellerFormBtn.addEventListener("click", resetSellerForm);
  elements.dashboardSellerSearch.addEventListener("input", (event) => {
    dashboardSellerFilter = event.target.value;
    renderDashboardSellers();
  });
  elements.dashboardSellersTable.addEventListener("click", (event) => {
    const edit = event.target.closest("[data-edit-seller]");
    const toggle = event.target.closest("[data-toggle-seller]");
    const del = event.target.closest("[data-delete-seller]");
    if (edit) editSeller(edit.dataset.editSeller);
    if (toggle) toggleSeller(toggle.dataset.toggleSeller);
    if (del) deleteSeller(del.dataset.deleteSeller);
  });

  elements.resetDemoDataBtn.addEventListener("click", () => {
    const ok = confirm("Restaurar dados iniciais da demo neste navegador?");
    if (!ok) return;
    data = structuredClone(initialData);
    saveData();
    resetProductForm();
    resetSellerForm();
    renderAll();
    notify("Dados iniciais restaurados.");
  });
}

function init() {
  if (!localStorage.getItem(STORAGE_KEY)) saveData();
  bindEvents();
  renderAll();
  updateAuthUi();
  resetProductForm();
  resetSellerForm();

  if (window.location.hash === "#painel" && currentUser) showDashboard();
}

init();
