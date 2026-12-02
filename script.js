// Número do WhatsApp (55 + DDD + número). Confira antes de publicar.
const WHATSAPP = "557999338676";

// Para atualizar o estoque, edite esta lista.
// ATENÇÃO: os valores abaixo são FICTÍCIOS. Troque pelos preços reais antes de publicar
// e apague o aviso de dados ilustrativos no index.html.
// "de" = preço anterior, "por" = preço atual. Sem "de", aparece só o preço atual.
// Sem "por", aparece "Consulte o valor".
// ATENÇÃO: combustível, câmbio, km e ano abaixo são FICTÍCIOS (exceto câmbio e ano do HB20X,
// lidos no adesivo do vidro). Troque pelos reais. Campos vazios ("") aparecem como "Consulte".
const VEICULOS = [
  { marca: "Hyundai", modelo: "HB20X", versao: "1.6 Automático · Branco", tipo: "carro", foto: "hyundai-hb20x", combustivel: "Flex", cambio: "Automático", km: "98.000", ano: "2015", de: 52900, por: 49900 },
  { marca: "Volkswagen", modelo: "Fox", versao: "Comfortline · 4 portas · Branco", tipo: "carro", foto: "vw-fox", combustivel: "Flex", cambio: "Manual", km: "82.000", ano: "2016", de: 54900, por: 51900 },
  { marca: "Chevrolet", modelo: "Agile", versao: "LT · 4 portas · Prata", tipo: "carro", foto: "chevrolet-agile", combustivel: "Flex", cambio: "Manual", km: "105.000", ano: "2012", de: 35900, por: 32900 },
  { marca: "Fiat", modelo: "Uno", versao: "Way · 4 portas · Preto", tipo: "carro", foto: "fiat-uno-way", combustivel: "Flex", cambio: "Manual", km: "112.000", ano: "2012", de: 34900, por: 31900 },
  { marca: "Honda", modelo: "Bros", versao: "NXR 160 · Vermelha", tipo: "moto", foto: "honda-bros", combustivel: "Flex", cambio: "Manual", km: "12.500", ano: "2023", de: 21900, por: 19900 },
  { marca: "Avelloz", modelo: "AZ1", versao: "Vermelha", tipo: "moto", foto: "avelloz-az1", combustivel: "Gasolina", cambio: "Semiautomático", km: "6.800", ano: "2024", de: 9990, por: 8990 },
];

// Endereço publicado do site. Troque se mudar de domínio.
const SITE = "https://leandrosanttosdev-tech.github.io/ronaldo-veiculos/";
const linkWhats = (texto) => `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(texto)}`;

// Mensagem do veículo: o link no final faz o WhatsApp mostrar a foto na prévia.
const mensagemVeiculo = (v) =>
  [`Olá! Tenho interesse neste veículo:`, `*${v.marca} ${v.modelo}*`, v.versao, "", `${SITE}v/${v.foto}.html`].join("\n");
const reais = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function blocoPreco({ de, por }) {
  if (!por) return `<div class="price"><strong>Consulte o valor</strong></div>`;
  if (!de || de <= por) return `<div class="price"><strong>${reais(por)}</strong></div>`;
  return `
    <div class="price">
      <span class="old">De <s>${reais(de)}</s></span>
      <span class="now">por <strong>${reais(por)}</strong></span>
    </div>`;
}

const abrirNovaAba = (a) => { a.target = "_blank"; a.rel = "noopener"; };

const ICONES = {
  combustivel: '<path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M7 7h6v4H7zM15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  cambio: '<circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M5 7v10M12 7v10M19 7v5H5"/>',
  km: '<path d="M4 19a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="15" r="1.5"/>',
  ano: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
};
const ROTULOS = { combustivel: "Combustível", cambio: "Câmbio", km: "Km", ano: "Ano" };

const ficha = (v) => `<ul class="specs">${Object.keys(ICONES).map((k) => `
  <li><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[k]}</svg><span><small>${ROTULOS[k]}</small>${v[k] || "Consulte"}</span></li>`).join("")}
</ul>`;

const cabecalho = (v) => `
  <div class="card-head">
    <img src="img/marcas/${v.marca.toLowerCase()}.svg" alt="">
    <div><h4>${v.modelo}</h4><small>${v.marca}</small></div>
  </div>
  <p class="version">${v.versao}</p>`;

const botaoWhats = (v) => `<a class="btn btn-green" target="_blank" rel="noopener"
  href="${linkWhats(mensagemVeiculo(v))}">Fale conosco</a>`;

const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function mostrarVeiculos(filtro = {}, busca = "") {
  const { tipo = "todos", marca = null } = filtro;
  const termos = normalizar(busca).split(/\s+/).filter(Boolean);
  const lista = VEICULOS.filter((v) => {
    const texto = normalizar(`${v.marca} ${v.modelo} ${v.versao}`);
    return (tipo === "todos" || v.tipo === tipo) && (!marca || v.marca === marca) && termos.every((t) => texto.includes(t));
  });
  document.getElementById("vazio").hidden = lista.length > 0;
  document.getElementById("veiculos").innerHTML = lista.map((v) => `
    <article class="card">
      <button class="card-photo" data-ver="${v.foto}" aria-label="Ver mais sobre ${v.marca} ${v.modelo}">
        <img src="img/card/${v.foto}.jpg" alt="${v.marca} ${v.modelo}" loading="lazy">
        ${v.de > v.por ? `<span class="badge">Oferta -${Math.round((1 - v.por / v.de) * 100)}%</span>` : ""}
      </button>
      <div class="card-body">
        ${cabecalho(v)}
        ${ficha(v)}
        ${blocoPreco(v)}
        <div class="card-actions">
          ${botaoWhats(v)}
          <button class="ver-mais" data-ver="${v.foto}">Ver mais detalhes</button>
        </div>
      </div>
    </article>`).join("");
}

// "Ver mais": abre a foto grande com todos os dados do veículo.
const detalhe = document.getElementById("detalhe");
document.getElementById("veiculos").addEventListener("click", (e) => {
  const alvo = e.target.closest("[data-ver]");
  if (!alvo) return;
  const v = VEICULOS.find((item) => item.foto === alvo.dataset.ver);
  detalhe.querySelector(".detail").innerHTML = `
    <img class="detail-photo" src="img/${v.foto}.jpg" alt="${v.marca} ${v.modelo}">
    <div class="card-body">${cabecalho(v)}${ficha(v)}${blocoPreco(v)}${botaoWhats(v)}</div>`;
  detalhe.showModal();
});
detalhe.addEventListener("click", (e) => {
  if (e.target === detalhe || e.target.closest(".close")) detalhe.close();
});

const campoBusca = document.getElementById("texto-busca");
const estado = { tipo: "todos", marca: null };

// Abas (Todos/Carros/Motos) e marcas funcionam juntas, e a busca por texto também.
function aplicarFiltros() {
  document.querySelectorAll("#filtros .abas button").forEach((b) => {
    const ativo = b.dataset.tipo === estado.tipo;
    b.classList.toggle("active", ativo);
    b.setAttribute("aria-selected", ativo);
  });
  document.querySelectorAll("#filtros .marcas button").forEach((b) => b.classList.toggle("active", b.dataset.filter === estado.marca));
  mostrarVeiculos(estado, campoBusca.value);
}

document.getElementById("filtros").addEventListener("click", (e) => {
  const aba = e.target.closest("[data-tipo]");
  const marca = e.target.closest(".marcas [data-filter]");
  const todos = e.target.closest(".btn-linha");
  if (aba) estado.tipo = aba.dataset.tipo;
  else if (marca) estado.marca = estado.marca === marca.dataset.filter ? null : marca.dataset.filter;
  else if (todos) { estado.tipo = "todos"; estado.marca = null; campoBusca.value = ""; }
  else return;
  aplicarFiltros();
});

const buscar = aplicarFiltros;
campoBusca.addEventListener("input", buscar);
document.getElementById("form-busca").addEventListener("submit", (e) => {
  e.preventDefault();
  buscar();
  document.getElementById("veiculos").scrollIntoView({ block: "center" });
});

document.querySelectorAll("[data-abrir]").forEach((botao) =>
  botao.addEventListener("click", () => document.getElementById(botao.dataset.abrir).showModal()));
document.querySelectorAll(".modal-form").forEach((janela) =>
  janela.addEventListener("click", (e) => {
    if (e.target === janela || e.target.closest(".close")) janela.close();
  }));

document.querySelectorAll("[data-whats]").forEach((a) => {
  a.href = linkWhats("Olá! Vim pelo site da Ronaldo Veículos.");
  abrirNovaAba(a);
});

// Os formulários não usam servidor: abrem o WhatsApp com os dados preenchidos.
document.querySelectorAll("form[data-assunto]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const linhas = [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`);
    window.open(linkWhats([form.dataset.assunto, ...linhas].join("\n")), "_blank", "noopener");
  });
});

const menu = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");
const alternarMenu = (aberto) => {
  menu.classList.toggle("open", aberto);
  menuBtn.setAttribute("aria-expanded", aberto);
};
menuBtn.addEventListener("click", () => alternarMenu(!menu.classList.contains("open")));
menu.addEventListener("click", () => alternarMenu(false));

document.getElementById("ano").textContent = new Date().getFullYear();
mostrarVeiculos("todos");

// Efeito 3D: o cartão inclina acompanhando o mouse (não se aplica a telas de toque).
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  const grade = document.getElementById("veiculos");
  grade.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    card.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 6}deg`);
  });
  grade.addEventListener("pointerout", (e) => {
    const card = e.target.closest(".card");
    if (!card || card.contains(e.relatedTarget)) return;
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
  });
}


// Quem abre o link de um veículo cai no site com os detalhes dele abertos.
const veiculoDoLink = location.hash.match(/^#veiculo-(.+)$/);
if (veiculoDoLink) document.querySelector(`.card [data-ver="${CSS.escape(veiculoDoLink[1])}"]`)?.click();

// Garantia: copia a mensagem do veículo. Se o WhatsApp abrir vazio, o cliente cola.
const avisoCopia = document.createElement("div");
avisoCopia.className = "aviso-copia";
avisoCopia.setAttribute("role", "status");
let tempoAviso;
document.addEventListener("click", (e) => {
  const link = e.target.closest("#veiculos a.btn-green, #detalhe a.btn-green");
  if (!link || !navigator.clipboard) return;
  const mensagem = new URL(link.href).searchParams.get("text");
  navigator.clipboard.writeText(mensagem).then(() => {
    // dentro da janela de detalhes, o aviso precisa ficar nela para aparecer por cima
    (link.closest("dialog") || document.body).appendChild(avisoCopia);
    avisoCopia.textContent = "Mensagem copiada. Se o WhatsApp abrir vazio, toque no campo de texto e escolha Colar.";
    clearTimeout(tempoAviso);
    tempoAviso = setTimeout(() => avisoCopia.remove(), 9000);
  }).catch(() => {});
});

// Seções aparecem suavemente ao rolar (sem animação para quem prefere menos movimento).
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("anima");
  const olho = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.add("visto"); olho.unobserve(i.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll("[data-reveal]").forEach((el) => olho.observe(el));
}

// Botões "Ver carros" e "Ver motos" do topo: escolhem a aba e descem até o estoque.
document.querySelectorAll("[data-ir-tipo]").forEach((a) =>
  a.addEventListener("click", () => document.querySelector(`#filtros [data-tipo="${a.dataset.irTipo}"]`)?.click()));

// Busca do topo: leva o texto para a busca do estoque e desce até os resultados.
document.querySelector(".busca-hero")?.addEventListener("submit", (e) => {
  e.preventDefault();
  campoBusca.value = document.getElementById("busca-topo").value;
  campoBusca.dispatchEvent(new Event("input"));
  document.getElementById("estoque").scrollIntoView({ behavior: "smooth" });
});
