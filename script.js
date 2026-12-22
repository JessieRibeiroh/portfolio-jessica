// Cadastro dos projetos: adicione imagens no array "gallery" de cada projeto.
const projects = [
  {
    title:"CATS WILD",
    category:"Design editorial",
    year:"2026",
    description:"Projeto editorial de revista de skate, com direção de arte, fotografia, colagem e diagramação.",
    tools:"InDesign, Photoshop",
    image:"WILS%202.jpg",
    gallery:["WILS%202.jpg","WILS%2022.jpg","WILS%2023.jpg","WILS%2024.jpg","WILS%2025.jpg","WILS%2026.jpg","WILS%2027.jpg"]
  },
  {
    title:"Projeto editorial",
    category:"Design editorial",
    year:"2026",
    description:"Projeto visual em formato vertical 1080 × 1350.",
    tools:"Photoshop, InDesign",
    image:"WILS%2022.jpg",
    gallery:["WILS%2022.jpg","WILS%202.jpg","WILS%2027.jpg"]
  },
  {
    title:"Vans — Classic Shoes",
    category:"Campanha conceitual",
    year:"2026",
    description:"Peça editorial em colagem, com referências à cultura skate.",
    tools:"Photoshop",
    image:"WILS%2024.jpg",
    gallery:["WILS%2024.jpg","WILS%2025.jpg"]
  },
  {
    title:"Fotografia de skate",
    category:"Fotografia editorial",
    year:"2026",
    description:"Ensaio visual em preto e branco com estética skate.",
    tools:"Direção de arte, fotografia",
    image:"WILS%2025.jpg",
    gallery:["WILS%2025.jpg","WILS%2026.jpg"]
  },
  {title:"Projeto autoral",category:"Experimentação",year:"2026",description:"Estudo autoral de imagem, cor e composição visual.",tools:"Photoshop",image:"projeto-05.svg",gallery:["projeto-05.svg"]},
  {title:"Composição artística",category:"Arte digital",year:"2026",description:"Composição visual com atmosfera e tratamento artístico.",tools:"Photoshop",image:"projeto-06.svg",gallery:["projeto-06.svg"]}
];

const grid = document.querySelector("#projects");
const modal = document.querySelector("#modal");
const content = document.querySelector("#modal-content");
let activeProject = null;
let activeImageIndex = 0;

projects.forEach(project => {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.innerHTML = `<img src="${project.image}" alt="${project.title}" loading="lazy">
    <span class="overlay"><small>${project.category} · ${project.year}</small>
    <strong>${project.title}</strong><span>${project.description}</span></span>`;
  card.addEventListener("click", () => openProject(project));
  grid.appendChild(card);
});

function openProject(project) {
  activeProject = project;
  activeImageIndex = 0;
  renderProject();
  modal.showModal();
}

function renderProject() {
  const images = activeProject.gallery?.length ? activeProject.gallery : [activeProject.image];
  const current = images[activeImageIndex];

  content.innerHTML = `
    <div class="project-view">
      <div class="project-gallery">
        <div class="main-image-wrap">
          <img class="main-project-image" src="${current}" alt="${activeProject.title} — imagem ${activeImageIndex + 1}">
          ${images.length > 1 ? `
            <button class="gallery-arrow prev" aria-label="Imagem anterior">‹</button>
            <button class="gallery-arrow next" aria-label="Próxima imagem">›</button>
            <span class="gallery-counter">${activeImageIndex + 1} / ${images.length}</span>
            <div class="gallery-dots">${images.map((_,i)=>`<button class="gallery-dot ${i===activeImageIndex?'selected':''}" data-index="${i}" aria-label="Ir para imagem ${i+1}"></button>`).join("")}</div>
          ` : ""}
        </div>
        ${images.length > 1 ? `<div class="thumb-strip">${images.map((src,i)=>`
          <button class="thumb ${i===activeImageIndex?'selected':''}" data-index="${i}" aria-label="Ver imagem ${i+1}">
            <img src="${src}" alt="Miniatura ${i+1}">
          </button>`).join("")}</div>` : ""}
      </div>
      <aside class="project-info">
        <small class="project-kicker">${activeProject.category} · ${activeProject.year}</small>
        <h2>${activeProject.title}</h2>
        <p>${activeProject.description}</p>
        <div class="project-meta">
          <div><b>Categoria</b><span>${activeProject.category}</span></div>
          <div><b>Ferramentas</b><span>${activeProject.tools || "A definir"}</span></div>
          <div><b>Ano</b><span>${activeProject.year}</span></div>
        </div>
        <p class="project-note">Apresentação do projeto, aplicações e processo criativo.</p>
      </aside>
    </div>`;

  content.querySelector(".prev")?.addEventListener("click", () => changeImage(-1));
  content.querySelector(".next")?.addEventListener("click", () => changeImage(1));
  content.querySelectorAll("[data-index]").forEach(button => {
    button.addEventListener("click", () => {
      activeImageIndex = Number(button.dataset.index);
      renderProject();
    });
  });
}

function changeImage(direction) {
  const images = activeProject.gallery?.length ? activeProject.gallery : [activeProject.image];
  activeImageIndex = (activeImageIndex + direction + images.length) % images.length;
  renderProject();
}

document.querySelector(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });
document.querySelector(".menu").addEventListener("click", () => document.querySelector(".header nav").classList.toggle("open"));
document.querySelectorAll(".header nav a").forEach(link => link.addEventListener("click", () => document.querySelector(".header nav").classList.remove("open")));
