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
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchOverlay.classList.contains("open")) closeSearch();
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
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

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = contactForm.elements.namedItem("name").value.trim();
  const email = contactForm.elements.namedItem("email").value.trim();
  const subject = encodeURIComponent("Solicitud de contacto - DrugStore");
  const body = encodeURIComponent(`Hola, me gustaría recibir orientación.\n\nNombre: ${name}\nCorreo electrónico: ${email}`);
  window.location.href = `mailto:info@drugstore.com?subject=${subject}&body=${body}`;
});

const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const pharmacyList = document.getElementById("pharmacyList");

const pharmacies = [
  { name: "Walgreens", address: "200 Wilmot Rd, Deerfield, IL 60015, EE. UU.", phone: "+1 847-315-2500", url: "https://www.walgreens.com/", status: "Cadena internacional" },
  { name: "CVS Pharmacy", address: "1 CVS Dr, Woonsocket, RI 02895, EE. UU.", phone: "+1 401-765-1500", url: "https://www.cvs.com/", status: "Cadena internacional" },
  { name: "Amazon Pharmacy", address: "Servicio en línea en Estados Unidos", phone: "Consulta el soporte desde su sitio oficial", url: "https://pharmacy.amazon.com/", status: "Farmacia en línea" },
  { name: "Publix Pharmacy", address: "3300 Publix Corporate Pkwy, Lakeland, FL 33811, EE. UU.", phone: "+1 863-688-1188", url: "https://www.publix.com/pharmacy", status: "Farmacia estadounidense" },
  { name: "Walmart Pharmacy", address: "702 SW 8th St, Bentonville, AR 72716, EE. UU.", phone: "+1 479-273-4000", url: "https://www.walmart.com/cp/pharmacy/5431", status: "Farmacia y multiservicios" },
  { name: "Costco Pharmacy", address: "999 Lake Dr, Issaquah, WA 98027, EE. UU.", phone: "+1 425-313-8100", url: "https://rx.costco.com/", status: "Farmacia estadounidense" },
  { name: "Kroger Pharmacy", address: "1014 Vine St, Cincinnati, OH 45202, EE. UU.", phone: "+1 513-762-4000", url: "https://www.kroger.com/health/pharmacy", status: "Farmacia estadounidense" },
  { name: "Guardian Pharmacy", address: "Raffles Place, Singapur", phone: "+65 6340 6360", url: "https://www.guardian.com.sg/", status: "Cadena internacional" }
];

function openProductModal(productName) {
  modalTitle.textContent = productName;
  pharmacyList.innerHTML = pharmacies.map((pharmacy) => `
    <a class="pharmacy-item" href="${pharmacy.url}" target="_blank" rel="noopener noreferrer" aria-label="Abrir sitio de ${pharmacy.name} en una nueva pestaña">
      <span class="pharmacy-icon" aria-hidden="true">+</span>
      <div>
        <strong>${pharmacy.name}</strong>
        <small>${pharmacy.address}<br>${pharmacy.phone}</small>
      </div>
      <span class="pharmacy-status">${pharmacy.status}</span>
    </a>
  `).join("");
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".product-card").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  const categoryName = card.querySelector(".product-info h3").textContent.trim();
  card.setAttribute("aria-label", `Ver farmacias disponibles para ${categoryName}`);

  const openCardModal = () => {
    openProductModal(categoryName);
  };
  card.addEventListener("click", openCardModal);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCardModal();
    }
  });
});

modalClose.addEventListener("click", closeProductModal);
productModal.querySelector("[data-modal-close]").addEventListener("click", closeProductModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && productModal.classList.contains("open")) closeProductModal();
});