// The booking form: sets the earliest event date, picks the package a
// visitor clicked, and sends the form without leaving the page.
import { todayIso } from '../lib/local-date.js';

const form = document.getElementById('booking-form');
const sent = document.getElementById('form-sent');
const status = document.getElementById('form-status');
const button = form.querySelector('button');
const packages = document.getElementById('package');

// Events can't be booked in the past, as the business counts days.
document.getElementById('event-date').min = todayIso(form.dataset.zone);

// A package's button preselects that package in the form.
for (const link of document.querySelectorAll('a[data-package]')) {
  link.addEventListener('click', () => {
    const option = [...packages.options].find((o) => o.text.startsWith(link.dataset.package));
    if (option) packages.value = option.value;
  });
}

function showError() {
  const email = document.createElement('a');
  email.href = `mailto:${form.dataset.email}`;
  email.textContent = form.dataset.email;
  status.replaceChildren("Your inquiry didn't send. Check your connection and try again, or email ", email, '.');
}

async function send(event) {
  event.preventDefault();
  const label = button.textContent;
  button.disabled = true;
  button.textContent = 'Sending…';
  status.replaceChildren();
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { accept: 'application/json' },
    });
    const result = await response.json().catch(() => ({}));
    if (!(response.ok && result.success)) throw new Error(result.message || `HTTP ${response.status}`);
    form.hidden = true;
    sent.hidden = false;
    sent.focus();
  } catch {
    showError();
    button.disabled = false;
    button.textContent = label;
  }
}

form.addEventListener('submit', send);
