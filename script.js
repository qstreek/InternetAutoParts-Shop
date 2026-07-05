const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const chatButton = document.querySelector("[data-chat-button]");
const chatPanel = document.querySelector("[data-chat-panel]");
const chatClose = document.querySelector("[data-chat-close]");
const hero = document.querySelector(".hero");
const marketLayout = document.querySelector(".market-layout");
const contentColumn = document.querySelector(".content-column");
const sideColumn = document.querySelector(".side-column");
const productGrid = document.querySelector("#products");
const oneColumnMarket = window.matchMedia("(max-width: 1240px)");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

const setFloatingChatState = () => {
  const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : window.innerHeight;
  document.body.classList.toggle("chat-ready", window.scrollY > heroBottom * 0.65);
};

const getScrollOffset = () => {
  const headerHeight = header?.offsetHeight ?? 0;
  return headerHeight + (window.matchMedia("(max-width: 680px)").matches ? 14 : 20);
};

const scrollToTarget = (hash, smooth = true) => {
  if (!hash || hash === "#") return;
  const target = document.querySelector(hash);
  if (!target) return;

  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - getScrollOffset());
  window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });

  if (window.history?.pushState) {
    window.history.pushState(null, "", hash);
  }
};

const moveCompatibilityColumn = () => {
  if (!marketLayout || !contentColumn || !sideColumn || !productGrid) return;

  if (oneColumnMarket.matches) {
    if (sideColumn.parentElement !== contentColumn) {
      productGrid.insertAdjacentElement("afterend", sideColumn);
    }
    return;
  }

  if (sideColumn.parentElement !== marketLayout) {
    marketLayout.appendChild(sideColumn);
  }
};

setHeaderState();
setFloatingChatState();
moveCompatibilityColumn();
window.addEventListener(
  "scroll",
  () => {
    setHeaderState();
    setFloatingChatState();
  },
  { passive: true }
);

oneColumnMarket.addEventListener?.("change", moveCompatibilityColumn);
window.addEventListener("resize", moveCompatibilityColumn);

menuToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", Boolean(isOpen));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const hash = link.getAttribute("href");

    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");

    if (hash !== "#") {
      scrollToTarget(hash);
    }
  });
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});

chatButton?.addEventListener("click", () => {
  const isOpen = chatPanel?.classList.toggle("is-open");
  chatPanel?.setAttribute("aria-hidden", String(!isOpen));
  chatButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
  chatButton.classList.toggle("is-open", Boolean(isOpen));
});

chatClose?.addEventListener("click", () => {
  chatPanel?.classList.remove("is-open");
  chatPanel?.setAttribute("aria-hidden", "true");
  chatButton?.setAttribute("aria-expanded", "false");
  chatButton?.classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && chatPanel?.classList.contains("is-open")) {
    chatClose?.click();
  }
});

const compatCard = document.querySelector(".compat-card");
const productCards = document.querySelectorAll(".product-card");
const compatFields = {
  image: document.querySelector('[data-compat-target="image"]'),
  title: document.querySelector('[data-compat-target="title"]'),
  code: document.querySelector('[data-compat-target="code"]'),
  analogOne: document.querySelector('[data-compat-target="analog-one"]'),
  analogTwo: document.querySelector('[data-compat-target="analog-two"]'),
  analogThree: document.querySelector('[data-compat-target="analog-three"]'),
  priceOne: document.querySelector('[data-compat-target="price-one"]'),
  priceTwo: document.querySelector('[data-compat-target="price-two"]'),
  priceThree: document.querySelector('[data-compat-target="price-three"]'),
};

const selectProduct = (card) => {
  productCards.forEach((item) => item.classList.toggle("is-selected", item === card));
  if (compatFields.image) {
    compatFields.image.src = card.dataset.compatImg;
    compatFields.image.alt = card.dataset.compatTitle;
  }
  compatFields.title.textContent = card.dataset.compatTitle;
  compatFields.code.textContent = card.dataset.compatCode;
  compatFields.analogOne.textContent = card.dataset.analogOne;
  compatFields.analogTwo.textContent = card.dataset.analogTwo;
  compatFields.analogThree.textContent = card.dataset.analogThree;
  compatFields.priceOne.textContent = card.dataset.priceOne;
  compatFields.priceTwo.textContent = card.dataset.priceTwo;
  compatFields.priceThree.textContent = card.dataset.priceThree;
  compatCard?.classList.add("is-updated");
  window.setTimeout(() => compatCard?.classList.remove("is-updated"), 260);
};

productCards.forEach((card) => {
  card.addEventListener("click", () => selectProduct(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectProduct(card);
    }
  });
});

const revealTargets = document.querySelectorAll(
  ".trust-item, .finder, .category-card, .product-card, .warehouse-card, .service-info article, .sto-panel, .why-grid article, .brands, .review-card"
);

revealTargets.forEach((target) => target.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
);

revealTargets.forEach((target) => observer.observe(target));

window.addEventListener("load", () => {
  if (window.location.hash) {
    window.setTimeout(() => scrollToTarget(window.location.hash, false), 80);
  }
});
