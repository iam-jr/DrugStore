const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const searchButton = document.getElementById("searchButton");
const searchOverlay = document.getElementById("searchOverlay");
const searchClose = document.getElementById("searchClose");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");
const productCards = [...document.querySelectorAll(".product-card")];
const productsSection = document.getElementById("productos");
const categoryDialog = document.getElementById("categoryDialog");
const categoryDialogTitle = document.getElementById("categoryDialogTitle");
const categoryDialogDescription = document.getElementById("categoryDialogDescription");
const categoryDialogClose = document.getElementById("categoryDialogClose");
const categoryDialogContact = document.getElementById("categoryDialogContact");
const categoryPharmacyList = document.getElementById("categoryPharmacyList");
const pharmacies = [
  { name: "Walgreens", url: "https://www.walgreens.com/" },
  { name: "CVS Pharmacy", url: "https://www.cvs.com/" },
  { name: "Amazon Pharmacy", url: "https://pharmacy.amazon.com/" },
  { name: "Walmart Pharmacy", url: "https://www.walmart.com/cp/pharmacy/5431" },
  { name: "Costco Pharmacy", url: "https://www.costco.com/pharmacy.html" },
  { name: "Publix Pharmacy", url: "https://www.publix.com/pharmacy" },
  { name: "Kroger Pharmacy", url: "https://www.kroger.com/health/pharmacy" },
  { name: "Guardian Pharmacy", url: "https://www.guardian-ida-remedysrx.ca/" }
];
const categoryDetails = {
  medicamentos: {
    title: "Medicamentos",
    description: "Opciones de venta libre. La disponibilidad y dispensación dependen de los requisitos legales aplicables."
  },
  insumos: {
    title: "Insumos de salud",
    description: "Material de curación y artículos de apoyo para establecimientos de salud. El catálogo y la disponibilidad varían según tu zona."
  },
  bienestar: {
    title: "Bienestar e higiene",
    description: "Productos de cuidado personal, higiene y suplementos de uso general. Las opciones disponibles varían según tu zona."
  }
};

document.querySelectorAll(".category-trigger, .product-btn[data-category]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const category = categoryDetails[button.dataset.category];
    if (!category) throw new Error(`Categoría desconocida: ${button.dataset.category}`);

    categoryDialogTitle.textContent = category.title;
    categoryDialogDescription.textContent = category.description;
    categoryPharmacyList.replaceChildren(...pharmacies.map((pharmacy) => {
      const link = document.createElement("a");
      link.className = "pharmacy-link";
      link.href = pharmacy.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = pharmacy.name;
      return link;
    }));
    categoryDialog.showModal();
  });
});

categoryDialogClose.addEventListener("click", () => categoryDialog.close());
categoryDialogContact.addEventListener("click", () => categoryDialog.close());
categoryDialog.addEventListener("click", (event) => {
  if (event.target === categoryDialog) categoryDialog.close();
});

function openSearch() {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => searchInput.focus(), 100);
}

function closeSearch() {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
  searchButton.focus();
}

searchButton.addEventListener("click", openSearch);
searchClose.addEventListener("click", closeSearch);
searchOverlay.addEventListener("click", (event) => {
  if (event.target === searchOverlay) closeSearch();
});
searchInput.addEventListener("input", () => {
  if (!searchInput.value.trim()) {
    productCards.forEach((card) => card.classList.remove("hidden"));
    searchStatus.textContent = "Escribe una categoría o producto y presiona Enter.";
  }
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  if (!query) {
    searchStatus.textContent = "Escribe una palabra para iniciar la búsqueda.";
    return;
  }

  document.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === "all");
  });
  let matches = 0;
  productCards.forEach((card) => {
    const isMatch = card.textContent.toLocaleLowerCase("es").includes(query);
    card.classList.toggle("hidden", !isMatch);
    if (isMatch) matches += 1;
  });

  searchStatus.textContent = matches
    ? `${matches} resultado${matches === 1 ? "" : "s"} encontrado${matches === 1 ? "" : "s"}.`
    : "No encontramos coincidencias. Prueba con otra palabra.";
  if (matches) {
    closeSearch();
    productsSection.scrollIntoView({ behavior: "smooth" });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchOverlay.classList.contains("open")) closeSearch();
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    productCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((anchor) => {
      anchor.classList.toggle("active", anchor.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });
sections.forEach((section) => observer.observe(section));
