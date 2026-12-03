import { TRIPS } from './data.js';

const $ = id => document.getElementById(id);
function node(tag, text, attrs = {}) {
  const element = document.createElement(tag);
  if (Array.isArray(text)) element.append(...text); else if (text !== undefined) element.textContent = text;
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  return element;
}
const exact = text => node('span', text, { translate: 'no' });
const PRICE = new Intl.NumberFormat('en', { style: 'currency', currency: 'KRW', maximumFractionDigits: 0 });
const SHORT_DAY = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
const dayOf = text => new Date(`${text.slice(0, 10)}T00:00:00Z`);
const longDay = text => `${SHORT_DAY.format(dayOf(text))} ${text.slice(0, 4)}`;
const duration = minutes => `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
let chosen = null;

function choose(trip) {
  chosen = trip;
  $('request-text').textContent = trip ? trip.request : '';
  $('describe-button').disabled = !trip;
  $('review-section').hidden = true;
  for (const button of document.querySelectorAll('.sample-prompt')) button.setAttribute('aria-pressed', String(button.textContent === trip?.request));
}
function review() {
  const card = node('li');
  card.append(node('p', chosen.summary, { class: 'trip-pair' }),
    ...chosen.flights.map(flight => node('p', `${flight.from} → ${flight.to} · ${longDay(flight.date)}`, { class: 'trip-flight' })));
  $('plan-trips').replaceChildren(card);
  $('review-section').hidden = false;
  $('review-section').scrollIntoView({ block: 'start' });
  $('review-heading').focus({ preventScroll: true });
}
function legLine(leg) {
  const shift = Math.round((dayOf(leg.arrive) - dayOf(leg.depart)) / 86400000);
  const arrival = node('span', leg.arrive.slice(11, 16), { class: 'leg-arrive' });
  if (shift) arrival.append(node('span', `+${shift}`, { class: 'day-shift', 'aria-hidden': 'true' }), node('span', `, ${SHORT_DAY.format(dayOf(leg.arrive))}`, { class: 'sr-only' }));
  return node('li', [
    node('span', [node('span', `${leg.from} → ${leg.to}`, { class: 'fare-route', translate: 'no' }), node('span', SHORT_DAY.format(dayOf(leg.depart)), { class: 'fare-date' })], { class: 'leg-label' }),
    node('span', leg.depart.slice(11, 16), { class: 'leg-depart' }), node('span', ' to ', { class: 'sr-only' }), node('span', undefined, { class: 'leg-track', 'aria-hidden': 'true' }), arrival,
    node('span', duration(leg.minutes), { class: 'fare-duration' }),
    node('span', leg.via ? ['Via ', exact(`${leg.via.name} (${leg.via.code})`)] : 'Nonstop', { class: 'fare-stops' })
  ], { class: 'fare-leg' });
}
function results() {
  $('results-summary').textContent = `${chosen.flights.map(flight => `${flight.from} → ${flight.to} · ${SHORT_DAY.format(dayOf(flight.date))}`).join(', ')} · ${chosen.summary}`;
  $('results-note').textContent = chosen.travellers === 1 ? 'Prices are for 1 adult.' : `Prices are totals for ${chosen.travellers} adults.`;
  $('fare-list').replaceChildren(...chosen.fares.map(fare => node('li', [
    node('div', [node('strong', [PRICE.format(fare.price), node('span', 'sample', { class: 'sample-tag' })], { class: 'fare-price', translate: 'no' }),
      node('span', fare.airline, { class: 'fare-carrier', translate: 'no' })], { class: 'fare-head' }),
    node('ol', fare.legs.map(legLine), { class: 'fare-legs' })
  ], { class: 'fare-group' })));
  $('plan-view').hidden = true;
  $('results-view').hidden = false;
  window.scrollTo(0, 0);
  $('results-title').focus({ preventScroll: true });
}

$('sample-list').replaceChildren(...TRIPS.map(trip => {
  const button = node('button', trip.request, { type: 'button', class: 'quiet sample-prompt', 'aria-pressed': 'false' });
  button.addEventListener('click', () => choose(trip));
  return node('li', [button]);
}));
$('describe-form').addEventListener('submit', event => { event.preventDefault(); review(); });
$('show-button').addEventListener('click', results);
$('choose-again').addEventListener('click', () => {
  choose(null);
  $('results-view').hidden = true;
  $('plan-view').hidden = false;
  window.scrollTo(0, 0);
  document.querySelector('.sample-prompt').focus({ preventScroll: true });
});
