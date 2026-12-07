import './styles.css';
import { BUSINESS, SERVICES, BRANDS } from './data/config.js';
import { VEHICLES } from './data/vehicles.js';
import { icon } from './icons.js';
import { vehicleArt } from './illustrations.js';
import {
  INTENTS, formatPrice, formatKm, waLink, vehicleMessage, contactMessage,
} from './whatsapp.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const assetUrl = (p) => new URL(p, document.baseURI).href;

/* ---------- Estático: íconos, enlaces, servicios, marcas ---------- */
function hydrateStatic() {
  $$('[data-icon]').forEach((el) => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)));
  $$('[data-wa]').forEach((a) => (a.href = waLink(`Hola ${BUSINESS.name}, quisiera hacer una consulta.`)));
  $$('[data-tel]').forEach((a) => (a.href = `tel:+${BUSINESS.whatsapp}`));
  $('#year').textContent = new Date().getFullYear();

  $('#services').innerHTML = SERVICES.map((s) => `
    <article class="service">
      <span class="service__icon">${icon(s.icon)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
    </article>`).join('');

  $('#brands').innerHTML = BRANDS.map((b) => `<li>${esc(b)}</li>`).join('');

  $('#serviceSelect').innerHTML = ['Consulta general', ...SERVICES.map((s) => s.title)]
    .map((t) => `<option>${esc(t)}</option>`).join('');

  $('#contactList').innerHTML = `
    <li>${icon('whatsapp')}<div><small>WhatsApp / Teléfono</small><a href="tel:+${BUSINESS.whatsapp}">${BUSINESS.phoneDisplay}</a></div></li>
    <li>${icon('pin')}<div><small>Ubicación</small><span>${esc(BUSINESS.city)}</span></div></li>
    <li>${icon('clock')}<div><small>Horario</small>${BUSINESS.hours.map((h) => `<span>${h.days}: ${h.time}</span>`).join('')}</div></li>`;
}

/* ---------- Navegación móvil ---------- */
function setupNav() {
  const btn = $('#navToggle');
  const nav = $('#nav');
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    btn.innerHTML = icon(open ? 'close' : 'menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  };
  set(false);
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => e.target.closest('a') && set(false));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
}

/* ---------- Catálogo ---------- */
const state = { filter: 'all', sort: 'featured' };

const sorters = {
  featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'year-desc': (a, b) => b.year - a.year,
};

const media = (v, cls) => v.image
  ? `<img class="${cls}" src="${esc(assetUrl(v.image))}" alt="${esc(`${v.brand} ${v.model}`)}" loading="lazy" />`
  : `<div class="${cls} art" style="--tint:${v.color}">${vehicleArt(v)}</div>`;

function card(v) {
  return `
  <article class="vcard">
    <a class="vcard__link" href="#vehiculo/${v.id}" data-open="${v.id}" aria-label="Ver ${esc(`${v.brand} ${v.model} ${v.year}`)}">
      <div class="vcard__media">
        ${media(v, 'vcard__img')}
        <span class="badge ${v.condition.startsWith('Nuev') ? 'badge--new' : ''}">${esc(v.condition)}</span>
        ${v.featured ? '<span class="badge badge--hot">Destacado</span>' : ''}
      </div>
      <div class="vcard__body">
        <p class="vcard__brand">${esc(v.brand)} · ${v.year}</p>
        <h3 class="vcard__title">${esc(v.model)}</h3>
        <p class="vcard__meta">${esc(v.engine.split('·')[0].trim())} · ${formatKm(v.km)}</p>
        <div class="vcard__foot">
          <span class="price"><small>Ref.</small> ${formatPrice(v.price)}</span>
          <span class="vcard__go">Consultar ${icon('arrow')}</span>
        </div>
      </div>
    </a>
  </article>`;
}

function renderCatalog() {
  const list = VEHICLES
    .filter((v) => state.filter === 'all' || v.type === state.filter)
    .sort(sorters[state.sort]);
  $('#catalog').innerHTML = list.map(card).join('');
  const motos = list.filter((v) => v.type === 'moto').length;
  const autos = list.length - motos;
  const parts = [motos && `${motos} motocicleta${motos > 1 ? 's' : ''}`, autos && `${autos} auto${autos > 1 ? 's' : ''}`].filter(Boolean);
  $('#results').textContent = `Mostrando ${parts.join(' y ')}`;
}

function setupCatalog() {
  $('#filters').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    state.filter = chip.dataset.filter;
    $$('[data-filter]').forEach((c) => c.setAttribute('aria-checked', String(c === chip)));
    renderCatalog();
  });
  $('#sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });
  $('#catalog').addEventListener('click', (e) => {
    const link = e.target.closest('[data-open]');
    if (!link) return;
    e.preventDefault();
    history.pushState({ vehicle: link.dataset.open }, '', `#vehiculo/${link.dataset.open}`);
    openVehicle(link.dataset.open);
  });
  renderCatalog();
}

/* ---------- Detalle + mensaje de WhatsApp ---------- */
const sheet = $('#sheet');

function openVehicle(id) {
  const v = VEHICLES.find((x) => x.id === id);
  if (!v) return;

  const specs = [
    ['Año', v.year], ['Estado', v.condition], ['Kilometraje', formatKm(v.km)],
    ['Motor', v.engine], ['Transmisión', v.transmission], ['Tipo', v.category], ['Color', v.colorName],
  ];

  $('#sheetBody').innerHTML = `
    <button class="sheet__close" type="button" data-close aria-label="Cerrar">${icon('close')}</button>
    <div class="sheet__media">${media(v, 'sheet__img')}</div>
    <div class="sheet__content">
      <p class="vcard__brand">${esc(v.brand)} · ${esc(v.category)}</p>
      <h2 id="sheetTitle" class="sheet__title">${esc(v.model)} <span>${v.year}</span></h2>
      <p class="sheet__price"><small>Precio de referencia</small>${formatPrice(v.price)}</p>
      <p class="sheet__desc">${esc(v.description)}</p>
      <dl class="specs">${specs.map(([k, val]) => `<div><dt>${k}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl>

      <form class="form" id="leadForm" novalidate>
        <h3>Consultar por WhatsApp</h3>
        <fieldset class="intent">
          <legend>¿Qué te gustaría hacer?</legend>
          ${Object.entries(INTENTS).map(([k, label], i) => `
            <label class="intent__opt">
              <input type="radio" name="intent" value="${k}" ${i === 0 ? 'checked' : ''} />
              <span>${label}</span>
            </label>`).join('')}
        </fieldset>
        <label class="field" id="offerField">
          <span>Tu oferta (USD) <em>opcional</em></span>
          <input name="offer" type="number" inputmode="numeric" min="0" step="50" placeholder="Ej. ${Math.round(v.price * 0.92 / 50) * 50}" />
        </label>
        <label class="field">
          <span>Tu nombre <em>opcional</em></span>
          <input name="name" autocomplete="name" placeholder="Ej. Juan Pérez" />
        </label>
        <label class="field">
          <span>Comentario o pregunta</span>
          <textarea name="comment" rows="3" placeholder="Ej. ¿Acepta parte de pago? ¿Tiene papeles al día?"></textarea>
        </label>
        <details class="preview">
          <summary>Vista previa del mensaje</summary>
          <pre id="preview"></pre>
        </details>
        <a class="btn btn--wa btn--block" id="sendWa" target="_blank" rel="noopener">${icon('whatsapp')} Enviar por WhatsApp</a>
      </form>
    </div>`;

  const form = $('#leadForm');
  const update = () => {
    const data = Object.fromEntries(new FormData(form));
    $('#offerField').hidden = data.intent !== 'negociar';
    const url = `${location.origin}${location.pathname}#vehiculo/${v.id}`;
    const msg = vehicleMessage(v, data, url);
    $('#preview').textContent = msg;
    $('#sendWa').href = waLink(msg);
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => { e.preventDefault(); $('#sendWa').click(); });
  update();

  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  $('.sheet__body', sheet).scrollTop = 0;
  document.body.classList.add('sheet-open');
}

function closeSheet() {
  if (!sheet.open) return;
  sheet.close();
}

function setupSheet() {
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('[data-close]')) closeSheet();
  });
  sheet.addEventListener('close', () => {
    document.body.classList.remove('sheet-open');
    if (location.hash.startsWith('#vehiculo/')) {
      if (history.state?.vehicle) history.back();
      else history.replaceState(null, '', '#catalogo');
    }
  });
  const sync = () => {
    const m = location.hash.match(/^#vehiculo\/(.+)$/);
    if (m) openVehicle(decodeURIComponent(m[1]));
    else closeSheet();
  };
  window.addEventListener('popstate', sync);
  // Enlace directo a un vehículo (p. ej. compartido por WhatsApp)
  if (location.hash.startsWith('#vehiculo/')) {
    document.getElementById('catalogo').scrollIntoView();
    sync();
  }
}

/* ---------- Formulario de contacto ---------- */
function setupContact() {
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    window.open(waLink(contactMessage(data)), '_blank', 'noopener');
  });
}

/* ---------- Header con sombra al hacer scroll ---------- */
function setupHeader() {
  const bar = $('.topbar');
  const onScroll = () => bar.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

hydrateStatic();
setupNav();
setupHeader();
setupCatalog();
setupSheet();
setupContact();
