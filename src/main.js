import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { contato, servicos, categorias, horarios, avaliacoes } from './data.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const brl = (v) => `R$ ${v.toLocaleString('pt-BR')}`;
const tempo = (min) => (min >= 60 ? `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}` : `${min} min`);

/* ---------- WhatsApp ---------- */
const waLink = (msg) => `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(msg)}`;
const MSG_GERAL = 'Olá, Igor! Quero agendar um horário na Barbearia do Becco. Quais horários você tem disponíveis?';
$$('.js-wa').forEach((a) => {
  a.href = waLink(MSG_GERAL);
  a.target = '_blank';
  a.rel = 'noopener';
});
['#link-rotas', '#barra-rotas'].forEach((s) => ($(s).href = contato.mapsUrl));
['#link-avaliacoes', '#link-avaliar'].forEach((s) => ($(s).href = contato.avaliacoesUrl));
$('#ano').textContent = new Date().getFullYear();

/* ---------- Scroll suave ---------- */
let lenis = null;
if (!reduz) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const irPara = (alvo) => {
  const el = $(alvo);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -56 });
  else el.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
};
$$('a[href^="#"]').forEach((a) => {
  const h = a.getAttribute('href');
  if (h.length < 2) return;
  a.addEventListener('click', (e) => {
    e.preventDefault();
    fecharMenu();
    irPara(h);
  });
});

/* ---------- Header ---------- */
const header = $('#header');
const barraMob = $('#barra-mob');
const aoRolar = () => {
  const y = window.scrollY;
  header.classList.toggle('is-rolado', y > 40);
  barraMob.classList.toggle('is-visivel', y > window.innerHeight * 0.7 && !comandaMobAtiva());
};
window.addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

// link ativo conforme a seção
const navLinks = $$('.header__nav a');
const secObs = new IntersectionObserver(
  (ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((l) => l.classList.toggle('is-ativo', l.getAttribute('href') === `#${en.target.id}`));
  }),
  { rootMargin: '-45% 0px -50% 0px' }
);
['servicos', 'espaco', 'igor', 'avaliacoes', 'visite'].forEach((id) => secObs.observe($(`#${id}`)));

/* ---------- Menu mobile ---------- */
const burger = $('#burger');
const menu = $('#menu');
function abrirMenu() {
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add('is-aberto'));
  burger.setAttribute('aria-expanded', 'true');
  burger.setAttribute('aria-label', 'Fechar menu');
  lenis?.stop();
  document.body.style.overflow = 'hidden';
}
function fecharMenu() {
  if (menu.hidden) return;
  menu.classList.remove('is-aberto');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Abrir menu');
  lenis?.start();
  document.body.style.overflow = '';
  setTimeout(() => { if (!menu.classList.contains('is-aberto')) menu.hidden = true; }, 700);
}
burger.addEventListener('click', () => (menu.hidden ? abrirMenu() : fecharMenu()));
document.addEventListener('keydown', (e) => e.key === 'Escape' && fecharMenu());

/* ---------- Hero: entrada suave ao carregar ---------- */
if (!reduz) {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__titulo .linha > span', { yPercent: 105, duration: 1.3, stagger: 0.09 }, 0.15)
    .from('.hero__arco', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.6, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
    .from('.hero__arco img', { scale: 1.18, duration: 2.4, ease: 'power2.out' }, 0)
    .from('#fresta', { outlineColor: 'rgba(201,169,110,0)', outlineOffset: 0, duration: 1.4, ease: 'power2.out' }, 0.9)
    .from('.hero__sub, .hero__acoes, .hero__prova', { opacity: 0, y: 18, duration: 1, stagger: 0.08 }, 0.7)
    .from('#selo', { opacity: 0, scale: 0.8, duration: 1.4 }, 1);

  // O texto do selo gira devagar conforme a página rola (a foto não se mexe).
  gsap.to('#selo text', {
    rotate: 180, svgOrigin: '60 60', ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
  });
}

/* ---------- Serviços + comanda ---------- */
const abas = $('#abas');
const marca = $('#abas-marca');
const lista = $('#lista');
const escolhidos = new Map();
let catAtual = categorias[0].id;

categorias.forEach((c, i) => {
  const b = document.createElement('button');
  b.className = 'aba';
  b.type = 'button';
  b.role = 'tab';
  b.id = `aba-${c.id}`;
  b.textContent = c.nome;
  b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
  b.tabIndex = i === 0 ? 0 : -1;
  b.addEventListener('click', () => trocarAba(c.id));
  abas.appendChild(b);
});
abas.addEventListener('keydown', (e) => {
  if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const idx = categorias.findIndex((c) => c.id === catAtual);
  const prox = categorias[(idx + (e.key === 'ArrowRight' ? 1 : -1) + categorias.length) % categorias.length];
  trocarAba(prox.id);
  $(`#aba-${prox.id}`).focus();
});

function moverMarca() {
  const ativa = $(`#aba-${catAtual}`);
  marca.style.width = `${ativa.offsetWidth}px`;
  marca.style.transform = `translateX(${ativa.offsetLeft}px)`;
}

function renderLista(animar) {
  lista.setAttribute('aria-labelledby', `aba-${catAtual}`);
  lista.innerHTML = servicos
    .filter((s) => s.categoria === catAtual)
    .map((s) => {
      const on = escolhidos.has(s.id);
      return `<div class="item">
        <div><h3 class="item__nome">${s.nome}</h3><p class="item__desc">${s.desc}</p></div>
        <div class="item__meta"><span class="item__preco">${brl(s.preco)}</span><span class="item__dur">${tempo(s.duracao)}</span></div>
        <button class="item__add" type="button" data-id="${s.id}" aria-pressed="${on}" aria-label="${on ? 'Remover' : 'Adicionar'} ${s.nome}">
          <svg><use href="#${on ? 'i-ok' : 'i-mais'}" /></svg>
        </button>
      </div>`;
    })
    .join('');
  if (animar && !reduz) {
    gsap.from($$('.item', lista), { opacity: 0, x: 24, duration: 0.6, stagger: 0.05, ease: 'power3.out' });
  }
}

function trocarAba(id) {
  if (id === catAtual) return;
  catAtual = id;
  $$('.aba').forEach((b) => {
    const on = b.id === `aba-${id}`;
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
  });
  moverMarca();
  if (reduz) return renderLista(false);
  gsap.to($$('.item', lista), {
    opacity: 0, x: -16, duration: 0.22, stagger: 0.02, ease: 'power2.in',
    onComplete: () => { renderLista(true); ScrollTrigger.refresh(); },
  });
}

lista.addEventListener('click', (e) => {
  const btn = e.target.closest('.item__add');
  if (!btn) return;
  const s = servicos.find((x) => x.id === btn.dataset.id);
  const on = !escolhidos.has(s.id);
  on ? escolhidos.set(s.id, s) : escolhidos.delete(s.id);
  btn.setAttribute('aria-pressed', on);
  btn.setAttribute('aria-label', `${on ? 'Remover' : 'Adicionar'} ${s.nome}`);
  btn.querySelector('use').setAttribute('href', on ? '#i-ok' : '#i-mais');
  renderComanda();
});

const comandaMob = $('#comanda-mob');
const servicosSec = $('#servicos');
let servicosVisivel = false;
const comandaMobAtiva = () => escolhidos.size > 0 && servicosVisivel && window.innerWidth <= 900;
new IntersectionObserver(([en]) => {
  servicosVisivel = en.isIntersecting;
  atualizarComandaMob();
  aoRolar();
}, { rootMargin: '0px 0px -30% 0px' }).observe(servicosSec);

function atualizarComandaMob() {
  const on = comandaMobAtiva();
  comandaMob.hidden = false;
  comandaMob.classList.toggle('is-visivel', on);
}

function mensagemComanda() {
  const itens = [...escolhidos.values()];
  const total = itens.reduce((t, s) => t + s.preco, 0);
  const linhas = itens.map((s) => `• ${s.nome} (${brl(s.preco)})`).join('\n');
  return `Olá, Igor! Quero agendar na Barbearia do Becco:\n${linhas}\nTotal: ${brl(total)}\nQuais horários você tem disponíveis?`;
}

function renderComanda() {
  const itens = [...escolhidos.values()];
  const total = itens.reduce((t, s) => t + s.preco, 0);
  const dur = itens.reduce((t, s) => t + s.duracao, 0);
  $('#comanda-itens').innerHTML = itens.map((s) => `<li><span>${s.nome}</span><span>${brl(s.preco)}</span></li>`).join('');
  $('#comanda-vazia').hidden = itens.length > 0;
  $('#limpar').hidden = itens.length === 0;
  $('#comanda-tempo').textContent = itens.length ? `cerca de ${tempo(dur)}` : '—';
  $('#comanda-preco').textContent = brl(total);
  const enviar = $('#comanda-enviar');
  enviar.setAttribute('aria-disabled', itens.length ? 'false' : 'true');
  const link = itens.length ? waLink(mensagemComanda()) : '#';
  enviar.href = link;
  enviar.target = '_blank';
  enviar.rel = 'noopener';
  $('#comanda-mob-enviar').href = link;
  $('#comanda-mob-enviar').target = '_blank';
  $('#comanda-mob-resumo').textContent = `${itens.length} ${itens.length === 1 ? 'serviço' : 'serviços'}, ${brl(total)}`;
  atualizarComandaMob();
  aoRolar();
  if (!reduz && itens.length) gsap.fromTo('#comanda-preco', { scale: 1.15 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
}
$('#limpar').addEventListener('click', () => {
  escolhidos.clear();
  renderLista(false);
  renderComanda();
});

renderLista(false);
renderComanda();
document.fonts.ready.then(moverMarca);
window.addEventListener('resize', moverMarca);

/* ---------- Galeria: parallax sutil e lightbox ---------- */
if (!reduz) {
  gsap.matchMedia().add('(min-width: 901px)', () => {
    gsap.to('.galeria__item--b', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.galeria', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.galeria__item--c', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.galeria', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
const lb = $('#lightbox');
$$('.galeria__btn').forEach((b) =>
  b.addEventListener('click', () => {
    $('#lightbox-img').src = b.dataset.src;
    $('#lightbox-img').alt = b.querySelector('img').alt;
    lb.showModal();
    lenis?.stop();
  })
);
$('#lightbox-fechar').addEventListener('click', () => lb.close());
lb.addEventListener('click', (e) => e.target === lb && lb.close());
lb.addEventListener('close', () => lenis?.start());

/* ---------- Avaliações ---------- */
if (avaliacoes.length) {
  const box = $('#depoimentos');
  box.hidden = false;
  box.innerHTML = avaliacoes
    .map((a) => `<blockquote class="depo"><div class="estrelas" aria-label="${a.estrelas} estrelas">${'★'.repeat(a.estrelas)}</div><p>“${a.texto}”</p><footer>${a.nome}, no Google</footer></blockquote>`)
    .join('');
}
// O "4,9" se enche de dourado quando entra na tela.
const numero = $('#nota-numero');
if (reduz) numero.style.setProperty('--enche', '98%');
else {
  gsap.fromTo(numero, { '--enche': '0%' }, {
    '--enche': '98%', duration: 1.8, ease: 'power2.inOut',
    scrollTrigger: { trigger: numero, start: 'top 75%', once: true },
  });
}

/* ---------- Horários ---------- */
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const agora = new Date();
const hoje = agora.getDay();
const ordem = [1, 2, 3, 4, 5, 6, 0];
$('#tabela-horarios tbody').innerHTML = ordem
  .map((d) => {
    const h = horarios[d];
    return `<tr class="${d === hoje ? 'is-hoje' : ''}"><td>${DIAS[d]}</td><td>${h ? `${h[0]} às ${h[1]}` : 'Fechado'}</td></tr>`;
  })
  .join('');

const min = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const status = $('#status');
const hHoje = horarios[hoje];
const agoraMin = agora.getHours() * 60 + agora.getMinutes();
if (hHoje && agoraMin >= min(hHoje[0]) && agoraMin < min(hHoje[1])) {
  status.classList.add('is-aberto');
  status.textContent = `Aberto agora, até ${hHoje[1]}`;
} else {
  let prox = null;
  for (let i = 0; i < 8; i++) {
    const d = (hoje + i) % 7;
    const h = horarios[d];
    if (h && (i > 0 || agoraMin < min(h[0]))) { prox = { d, h, i }; break; }
  }
  status.textContent = prox
    ? `Fechado agora. Abre ${prox.i === 0 ? 'hoje' : prox.i === 1 ? 'amanhã' : DIAS[prox.d].toLowerCase()} às ${prox.h[0]}`
    : 'Fechado agora';
}

/* ---------- Mapa (carrega só quando chega perto) ---------- */
const mapaEl = $('#mapa');
new IntersectionObserver(async ([en], obs) => {
  if (!en.isIntersecting) return;
  obs.disconnect();
  const L = (await import('leaflet')).default;
  const map = L.map(mapaEl, { scrollWheelZoom: false, zoomControl: true, attributionControl: true })
    .setView([contato.lat, contato.lng], 16);
  // Tiles do OpenStreetMap escurecidos via CSS (sem chave de API).
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap',
    maxZoom: 19,
    className: 'mapa-escuro',
  }).addTo(map);
  const icon = L.divIcon({
    className: 'pino',
    html: '<svg viewBox="0 0 200 200"><use href="#logo" /></svg>',
  });
  L.marker([contato.lat, contato.lng], { icon, title: 'Barbearia do Becco' })
    .addTo(map)
    .on('click', () => window.open(contato.mapsUrl, '_blank', 'noopener'));
}, { rootMargin: '400px' }).observe(mapaEl);

/* Recalcula posições quando as imagens e fontes terminam de carregar */
window.addEventListener('load', () => ScrollTrigger.refresh());
