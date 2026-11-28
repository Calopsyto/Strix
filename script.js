document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.getElementById("mobile-menu");
const contactDialog = document.getElementById("contact-dialog");
const yearEl = document.getElementById("current-year");
const productGrid = document.getElementById("product-grid");
const catalogCount = document.getElementById("catalog-count");

const PRODUCTS = [
  {
    name: "Anel Aura",
    category: "joias",
    tag: "Joias",
    description: "Banho em ouro 18k com acabamento polido. Peça demonstrativa do futuro catálogo.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
    alt: "Imagem temporária de anel"
  },
  {
    name: "Brincos Sol",
    category: "joias",
    tag: "Joias",
    description: "Design orgânico e leve, pensado para o uso diário. Espaço reservado.",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85",
    alt: "Imagem temporária de brincos"
  },
  {
    name: "Relógio Meridiano",
    category: "relogios",
    tag: "Relógios",
    description: "Caixa em aço e mostrador minimalista. Demonstração até a chegada do catálogo oficial.",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
    alt: "Imagem temporária de relógio"
  },
  {
    name: "Corrente Éter",
    category: "joias",
    tag: "Joias",
    description: "Elos finos com fecho disfarçado. Imagem e texto são apenas demonstrativos.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
    alt: "Imagem temporária de corrente"
  },
  {
    name: "Relógio Vetor",
    category: "relogios",
    tag: "Relógios",
    description: "Pulseira em couro e caixa fina. Espaço reservado para o produto oficial.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
    alt: "Imagem temporária de relógio de pulso"
  },
  {
    name: "Pingente Índice",
    category: "acessorios",
    tag: "Acessórios",
    description: "O detalhe que muda tudo. Peça demonstrativa enquanto o catálogo não é publicado.",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
    alt: "Imagem temporária de pingente"
  }
];

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

function observeReveals(scope = document) {
  const groups = new Map();
  scope.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
    const parent = el.parentElement || document.body;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });
  groups.forEach((elements) => {
    elements.forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index * 90, 450)}ms`;
      revealObserver.observe(el);
    });
  });
}

function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  mobileMenu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu && !mobileMenu.hidden) setMenu(false);
});

function handleScroll() {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
}

handleScroll();
window.addEventListener("scroll", handleScroll, { passive: true });

function openWhatsApp(message) {
  const number = typeof WHATSAPP_NUMBER === "string" ? WHATSAPP_NUMBER.trim() : "";
  if (number) {
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    return;
  }
  contactDialog?.showModal();
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-whatsapp]");
  if (!trigger) return;
  event.preventDefault();
  openWhatsApp(trigger.dataset.message || "Olá, STRIX!");
});

contactDialog?.querySelector("[data-dialog-close]")?.addEventListener("click", () => {
  contactDialog.close();
});

contactDialog?.addEventListener("click", (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

if (yearEl) yearEl.textContent = new Date().getFullYear();

function productCard(product, index) {
  const number = String(index + 1).padStart(2, "0");
  return `
    <article class="product-card reveal" data-category="${product.category}">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.alt}" width="900" height="1100" loading="lazy">
        <span class="image-placeholder-label">Imagem temporária</span>
      </div>
      <div class="product-info">
        <p class="product-meta"><span>${product.tag}</span><span>${number} / demonstração</span></p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <a class="product-inquiry" href="#atendimento" data-whatsapp data-message="Olá, STRIX! Tenho interesse na peça ${product.name}.">
          Consultar disponibilidade
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>`;
}

function renderProducts(filter) {
  if (!productGrid) return;
  const visible = PRODUCTS.filter((product) => filter === "todos" || product.category === filter);
  productGrid.innerHTML = visible.map(productCard).join("");
  if (catalogCount) {
    catalogCount.textContent = `${String(visible.length).padStart(2, "0")} Itens encontrados`;
  }
  observeReveals(productGrid);
}

const filterButtons = document.querySelectorAll(".filter-button");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((other) => {
      const active = other === button;
      other.classList.toggle("active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    renderProducts(button.dataset.filter || "todos");
  });
});

renderProducts("todos");
observeReveals();
