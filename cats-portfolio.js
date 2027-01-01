// Cadastro dos projetos: adicione imagens no array "gallery" de cada projeto.
const projects = [
  {
    title:"Projeto Cats Wild",
    category:"Revista independente · Design editorial",
    year:"2026",
    description:"Cats Wild Magazine — uma publicação autoral sobre skate, cultura urbana e expressão visual.",
    tools:"InDesign, Photoshop",
    image:"/portfolio-jessica/assets/cats-wild/cats-wild-capa.webp",
    gallery:["projeto-01.svg"],
    caseStudy:true,
  },
  {title:"Campanha visual",category:"Arte digital",year:"2026",description:"Peças digitais desenvolvidas para uma campanha, com linguagem visual própria.",tools:"Photoshop, Illustrator",image:"projeto-02.svg",gallery:["projeto-02.svg"]},
  {title:"Trabalhos Rede Vida",category:"Artes Religiosas",year:"2026",description:"Seleção de peças de arte religiosa e comunicação visual desenvolvidas para a Rede Vida, reunindo homenagens, santos e conteúdos de inspiração cristã.",tools:"Direção de arte, Photoshop",image:"WhatsApp Image 2026-12-31 at 21.43.11 CAPA (1).jpeg",gallery:[
    "WhatsApp Image 2026-12-31 at 21.43.11 CAPA (1).jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.08.jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.08 (2).jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.09 (2).jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.10 (2).jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.10 (3).jpeg"
  ]},
  {title:"Inspiração Arcanjos",category:"Artes Religiosas",year:"2026",description:"Série autoral de artes religiosas inspiradas nos arcanjos São Gabriel, São Rafael e São Miguel.",tools:"Direção de arte, Photoshop",image:"WhatsApp Image 2026-12-31 at 21.43.11.jpeg",gallery:[
    "572b6b1b-f350-4f9d-97f4-7595f08ad97b.jpg",
    "WhatsApp Image 2026-12-31 at 21.43.09 (4).jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.10 (1).jpeg",
    "WhatsApp Image 2026-12-31 at 21.43.11.jpeg"
  ]},
  {title:"Halloween — Deuses Gregos",category:"Artes temáticas · Halloween",year:"2026",description:"Coleção de artes elaboradas para o Halloween, inspiradas nas deusas da mitologia grega, com atmosferas sombrias e composições digitais autorais.",tools:"Direção de arte, Photoshop",image:"Prancheta 1 copiar.png",gallery:["Prancheta 1 copiar.png","3.png"]},
  {title:"Flyer digital",category:"Flyer",year:"2026",description:"Criação de flyer com foco em impacto visual, composição e comunicação.",tools:"Photoshop",image:"projeto-03.svg",gallery:["projeto-03.svg"]},
  {title:"Social media",category:"Redes sociais",year:"2026",description:"Sistema de peças para comunicação digital e presença nas redes.",tools:"Photoshop, Illustrator",image:"projeto-04.svg",gallery:["projeto-04.svg"]},
  {title:"Projeto autoral",category:"Experimentação",year:"2026",description:"Estudo autoral de imagem, cor e composição visual.",tools:"Photoshop",image:"projeto-05.svg",gallery:["projeto-05.svg"]},
  {title:"Composição artística",category:"Arte digital",year:"2026",description:"Composição visual com atmosfera e tratamento artístico.",tools:"Photoshop",image:"projeto-06.svg",gallery:["projeto-06.svg"]},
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
  if (project.caseStudy) { renderCatsWild(); return; }
  modal.classList.toggle("fullscreen-project", Boolean(project.fullscreen));
  modal.classList.toggle("arrows-only", Boolean(project.arrowsOnly));
  renderProject();
  modal.showModal();
}

function renderProject() {
  if (activeProject.caseStudy) { renderCatsWild(); return; }

  if (activeProject.pdf) {
    content.innerHTML = `<div class="pdf-project-view">
      <iframe src="${activeProject.pdf}#toolbar=1&navpanes=0&view=FitH"
        title="${activeProject.title}" loading="eager"></iframe>
    </div>`;
    return;
  }

  const images = activeProject.gallery?.length ? activeProject.gallery : [activeProject.image];
  const current = images[activeImageIndex];

  content.innerHTML = `
    <div class="project-view">
      <div class="project-gallery">
        <div class="main-image-wrap">
          <img class="main-project-image" src="${current}" alt="${activeProject.displayTitle || activeProject.title} — imagem ${activeImageIndex + 1}">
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
        <h2>${activeProject.displayTitle || activeProject.title}</h2>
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


function renderCatsWild() {
  document.body.classList.add("cats-active");
  document.querySelector("#inicio").style.display = "none";
  document.querySelector("footer").style.display = "none";
  modal.close();
  const header = document.querySelector(".header");
  const brand = header.querySelector(".brand");
  const nav = header.querySelector("nav");
  if (!window.catsOriginalHeader) window.catsOriginalHeader = { brand: brand.textContent, href: brand.getAttribute("href"), nav: nav.innerHTML };
  brand.innerHTML = '<img class="cats-brand-logo" src="/portfolio-jessica/assets/cats-wild/cats-wild-logo.png" alt="CATS WILD">';
  brand.setAttribute("href", "#cats-page");
  nav.innerHTML = '<a href="#" id="catsHeaderBack">← Portfólio</a><a href="#cats-spreads">Revista</a><a href="#cats-flats">Artes</a><a href="#cats-digital">Digital</a>';
  const pageRoot = document.createElement("main");
  pageRoot.id = "cats-page";
  document.body.appendChild(pageRoot);
  pageRoot.innerHTML = `
    <article class="cats-case">
      <header class="cats-case-header">
        <a class="cats-back" href="#" id="catsBack">← Voltar ao portfólio</a>
        <span>JÉSSICA RIBEIRO — DESIGN & FOTOGRAFIA</span>
        <nav><a href="#cats-cover">Projeto</a><a href="#cats-spreads">Revista</a><a href="#cats-digital">Digital</a></nav>
      </header>
      <main class="cats-case-main">
        <p class="cats-kicker">PROJETOS / 01 · CATS WILD MAGAZINE — EDITORIAL & DIREÇÃO DE ARTE</p>
        <h1>CATS WILD MAGAZINE — ISSUE 01</h1>
        <p class="cats-subtitle">Direção de Arte, Design Editorial & Cultura Urbana</p>
        <section id="cats-cover" class="cats-cover-art cats-cover-carousel" aria-label="Galeria de imagens da revista Cats Wild"><button class="cats-cover-arrow prev" id="catsCoverPrev" type="button" aria-label="Imagem anterior">‹</button><figure class="cats-cover-slide"><img id="catsCoverImage" src="/portfolio-jessica/assets/cats-wild/Prancheta%201.png" alt="Cats Wild — apresentação da revista" loading="eager"></figure><button class="cats-cover-arrow next" id="catsCoverNext" type="button" aria-label="Próxima imagem">›</button><span class="cats-cover-count" id="catsCoverCount">01 / 09</span></section>
        <p class="cats-meta">Edição independente · 2026 · Direção de Arte e Diagramação por Jéssica Ribeiro</p>
        <section id="cats-spreads" class="cats-case-section">
          <div class="cats-section-heading"><div><h2>01 / FOLHEIE A REVISTA — MOCKUP INTERATIVO</h2><p>Uma visão das páginas e da narrativa visual da publicação.</p></div><span>01 — 06</span></div>
          <div class="cats-gallery-stage"><button class="cats-page-arrow" id="catsPrev" aria-label="Mockup anterior">‹</button><figure class="cats-mockup-frame"><img id="catsMockupImage" src="/portfolio-jessica/assets/cats-wild/Prancheta%201.png" alt="Cats Wild — Vans e Tatiana Ribeiro" loading="eager"></figure><button class="cats-page-arrow" id="catsNext" aria-label="Próximo mockup">›</button></div><div class="cats-slider-controls"><span id="catsCounter">01 / 06</span><div id="catsThumbs" class="cats-thumbs"></div></div><p id="catsMockupCaption" class="cats-mockup-caption">Vans · Tatiana Ribeiro</p>
        </section>
        <section id="cats-flats" class="cats-case-section"><div class="cats-section-heading"><div><h2>02 / DIAGRAMAÇÃO & ARTES ORIGINAIS (FLAT)</h2><p>Composição, ritmo editorial e direção de arte das páginas.</p></div></div>
          <div class="cats-flat-grid">
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/01-lorena-fernandez.webp" alt="Flat 01 — Lorena Fernández" loading="lazy"><figcaption>01 · Lorena Fernández</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/02-vans-tatiana-ribeiro.webp" alt="Flat 02 — Vans e Tatiana Ribeiro" loading="lazy"><figcaption>02 · Vans · Tatiana Ribeiro</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/03-mikaela-silva.webp" alt="Flat 03 — Mikaela Silva" loading="lazy"><figcaption>03 · Mikaela Silva</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/04-manoela-viana.webp" alt="Flat 04 — Manoela Viana" loading="lazy"><figcaption>04 · Manoela Viana</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/05-volcom-eyewear.webp" alt="Flat 05 — Volcom Eyewear" loading="lazy"><figcaption>05 · Volcom Eyewear</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/06-amanda-vieira-wallride.webp" alt="Flat 06 — Amanda Vieira Wallride" loading="lazy"><figcaption>06 · Amanda Vieira — Wallride</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/07-hip-hop-rafaela-lizardo.webp" alt="Flat 07 — Hip Hop e Rafaela Lizardo" loading="lazy"><figcaption>07 · Hip Hop — Rafaela Lizardo</figcaption></figure>
            <figure><img src="/portfolio-jessica/assets/cats-wild/flat/08-cats-wild-abertura.jpg" alt="Flat A1 — Capa e contracapa" loading="lazy"><figcaption>A1 · Capa e contracapa</figcaption></figure>
          </div>
        </section>
        <section id="cats-digital" class="cats-case-section"><div class="cats-section-heading"><div><h2>03 / EXTENSÃO DIGITAL — ADAPTAÇÃO PARA INSTAGRAM</h2><p>Desdobramentos da identidade editorial para o ambiente digital.</p></div></div>
          <div class="cats-phone-grid"><div class="cats-phone"><div class="cats-phone-screen cats-phone-a"><b>CATS<br>WILD</b><span>ISSUE 01</span></div><small>FEED · CAPA</small></div><div class="cats-phone"><div class="cats-phone-screen cats-phone-b"><b>STREET<br>PORTRAITS</b></div><small>STORY · PERFIL</small></div><div class="cats-phone"><div class="cats-phone-screen cats-phone-c"><b>SKATE<br>IS CULTURE</b></div><small>STORY · EDITORIAL</small></div><div class="cats-phone"><div class="cats-phone-screen cats-phone-d"><b>CLASSIC<br>SHOES</b></div><small>FEED · CAMPANHA</small></div></div>
        </section>
      </main><footer class="cats-case-footer"><span>© JÉSSICA RIBEIRO · 2026</span><a href="#" id="catsFooterBack">← VOLTAR AO PORTFÓLIO</a></footer>
    </article>`;
  const back=()=>{
    stopCoverAuto();
    pageRoot.remove();
    document.body.classList.remove("cats-active");
    document.querySelector("#inicio").style.display = "";
    document.querySelector("footer").style.display = "";
    brand.textContent = window.catsOriginalHeader.brand;
    brand.setAttribute("href", window.catsOriginalHeader.href);
    nav.innerHTML = window.catsOriginalHeader.nav;
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
  };
  pageRoot.querySelector("#catsBack").addEventListener("click",e=>{e.preventDefault();back();});
  pageRoot.querySelector("#catsFooterBack").addEventListener("click",e=>{e.preventDefault();back();});
  nav.querySelector("#catsHeaderBack").addEventListener("click",e=>{e.preventDefault();back();});

  // Lightbox para ampliar os flats originais sem recomprimir as imagens.
  const lightbox=document.createElement("div");
  lightbox.className="cats-image-lightbox";
  lightbox.setAttribute("role","dialog");
  lightbox.setAttribute("aria-modal","true");
  lightbox.setAttribute("aria-label","Imagem ampliada");
  lightbox.innerHTML='<button type="button" class="cats-lightbox-close" aria-label="Fechar imagem">×</button><img alt="Imagem ampliada">';
  pageRoot.appendChild(lightbox);
  const lightboxImage=lightbox.querySelector("img");
  const closeLightbox=()=>{lightbox.classList.remove("is-open");lightboxImage.removeAttribute("src");};
  pageRoot.querySelectorAll(".cats-flat-grid figure>img").forEach(img=>{
    img.tabIndex=0;
    img.setAttribute("role","button");
    img.setAttribute("aria-label","Ampliar: "+img.alt);
    const open=()=>{lightboxImage.src=img.currentSrc||img.src;lightboxImage.alt=img.alt;lightbox.classList.add("is-open");};
    img.addEventListener("click",open);
    img.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});
  lightbox.querySelector(".cats-lightbox-close").addEventListener("click",closeLightbox);
  document.addEventListener("keydown",function catsLightboxEscape(e){
    if(e.key==="Escape"&&lightbox.classList.contains("is-open"))closeLightbox();
  });
  const bannerImages=[
    {file:"5e4c6979-cf1c-472f-86fc-cfcdfbcc63bc.png",label:"Fotografia · Revista aberta com adesivos",alt:"Fotografia da revista Cats Wild aberta, com página de adesivos"},
    {file:"e72dd760-630d-42d2-bae5-fc4e27b1b962.png",label:"Fotografia · Capas no bowl",alt:"Fotografia das capas da revista Cats Wild sobre a pista de skate"},
    {file:"f2a4848b-f715-4ef1-9946-951db8060bdc.png",label:"Fotografia · Leitura na pista",alt:"Fotografia de uma skatista lendo a revista Cats Wild na pista"}
  ];
  const mockups=[
    {file:"Prancheta%201.png",label:"Mockup · Prancheta 01",alt:"Mockup Cats Wild — Prancheta 1"},
    {file:"Prancheta%202.png",label:"Mockup · Prancheta 02",alt:"Mockup Cats Wild — Prancheta 2"},
    {file:"Prancheta%203.png",label:"Mockup · Prancheta 03",alt:"Mockup Cats Wild — Prancheta 3"},
    {file:"Prancheta%204.png",label:"Mockup · Prancheta 04",alt:"Mockup Cats Wild — Prancheta 4"},
    {file:"Prancheta%205.png",label:"Mockup · Prancheta 05",alt:"Mockup Cats Wild — Prancheta 5"},
    {file:"Prancheta%206.png",label:"Mockup · Prancheta 06",alt:"Mockup Cats Wild — Prancheta 6"},
  ];
  // Carrossel do banner principal: usa as mesmas imagens atuais dos mockups.
  let coverPage=0;
  let coverTimer=null;
  const coverImage=pageRoot.querySelector("#catsCoverImage");
  const drawCover=()=>{
    const item=bannerImages[coverPage];
    coverImage.src="/portfolio-jessica/assets/cats-wild/"+item.file;
    coverImage.alt=item.alt;
    pageRoot.querySelector("#catsCoverCount").textContent=String(coverPage+1).padStart(2,"0")+" / "+String(bannerImages.length).padStart(2,"0");
  };
  const stopCoverAuto=()=>{if(coverTimer){clearInterval(coverTimer);coverTimer=null;}};
  const startCoverAuto=()=>{stopCoverAuto();coverTimer=setInterval(()=>{coverPage=(coverPage+1)%bannerImages.length;drawCover();},5000);};
  const moveCover=direction=>{coverPage=(coverPage+direction+bannerImages.length)%bannerImages.length;drawCover();startCoverAuto();};
  pageRoot.querySelector("#catsCoverPrev").addEventListener("click",()=>moveCover(-1));
  pageRoot.querySelector("#catsCoverNext").addEventListener("click",()=>moveCover(1));
  const coverStage=pageRoot.querySelector(".cats-cover-carousel");
  coverStage.addEventListener("mouseenter",stopCoverAuto);
  coverStage.addEventListener("mouseleave",startCoverAuto);
  coverStage.addEventListener("focusin",stopCoverAuto);
  coverStage.addEventListener("focusout",startCoverAuto);
  drawCover();
  startCoverAuto();

  let page=0;
  const draw=()=>{
    const item=mockups[page],img=pageRoot.querySelector("#catsMockupImage");
    img.src="/portfolio-jessica/assets/cats-wild/"+item.file;img.alt=item.alt;
    pageRoot.querySelector("#catsCounter").textContent=String(page+1).padStart(2,"0")+" / "+String(mockups.length).padStart(2,"0");
    pageRoot.querySelector("#catsMockupCaption").textContent=item.label;
    pageRoot.querySelectorAll(".cats-thumb").forEach((b,i)=>b.classList.toggle("active",i===page));
  };
  mockups.forEach((item,i)=>{
    const b=document.createElement("button");b.className="cats-thumb"+(i===0?" active":"");
    b.type="button";b.textContent=String(i+1).padStart(2,"0");b.title=item.label;
    b.addEventListener("click",()=>{page=i;draw();});pageRoot.querySelector("#catsThumbs").appendChild(b);
  });
  pageRoot.querySelector("#catsPrev").addEventListener("click",()=>{page=(page+mockups.length-1)%mockups.length;draw();});
  pageRoot.querySelector("#catsNext").addEventListener("click",()=>{page=(page+1)%mockups.length;draw();});
  draw();

}

document.querySelector(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });
document.querySelector(".menu").addEventListener("click", () => document.querySelector(".header nav").classList.toggle("open"));
document.querySelectorAll(".header nav a").forEach(link => link.addEventListener("click", () => document.querySelector(".header nav").classList.remove("open")));
