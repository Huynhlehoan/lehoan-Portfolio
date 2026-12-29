// Checks behind "Test this page" in the hero. They inspect the real page:
// nothing here is hard-coded to pass. Each returns { ok, detail }.
import { dict, projects } from '../data/content.js';
import { mindcare } from '../data/mindcareCaseStudy.js';
import { mistwing } from '../data/mistwingCaseStudy.js';
import { hiennang } from '../data/hiennangCaseStudy.js';
import { validateContact } from './validate.js';

export const CV_PATH = '/cv/Huynh_Le_Hoan_CV.pdf';

function shape(node, path = '') {
  if (node === null || typeof node !== 'object') return [path];
  return Object.keys(node).flatMap((k) => shape(node[k], `${path}.${k}`));
}

function i18n() {
  let count = 0;
  let missing = 0;
  for (const source of [dict, mindcare, mistwing, hiennang]) {
    const en = new Set(shape(source.en));
    const vi = new Set(shape(source.vi));
    count += en.size;
    missing += [...en].filter((k) => !vi.has(k)).length + [...vi].filter((k) => !en.has(k)).length;
  }
  return { ok: missing === 0, detail: missing ? `${missing} / ${count}` : `${count} / ${count}` };
}

function form() {
  const cases = [
    ['', false], ['hoan', false], ['hoan@', false], ['@mail.com', false],
    ['hoan@mail', false], ['ho an@mail.com', false], ['hoan@mail..com', false],
    ['hoan@mail.com', true], ['le.hoan+cv@mail.com.vn', true],
  ];
  const right = cases.filter(([email, valid]) => {
    const errors = validateContact({ name: 'a', subject: 'a', message: 'a', email });
    return !errors.email === valid;
  }).length;
  return { ok: right === cases.length, detail: `${right} / ${cases.length}` };
}

const loads = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0);
    img.onerror = () => resolve(false);
    img.src = src;
  });

async function images() {
  const list = projects.filter((p) => p.image);
  const results = await Promise.all(list.map((p) => loads(p.image)));
  const ok = results.filter(Boolean).length;
  return { ok: ok === list.length, detail: `${ok} / ${list.length}` };
}

function alt() {
  const all = [...document.querySelectorAll('img')];
  const ok = all.filter((img) => img.alt.trim() !== '').length;
  return { ok: ok === all.length, detail: `${ok} / ${all.length}` };
}

// Resolve any CSS color to RGB by painting one pixel.
function rgb(color) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
}

function luminance(color) {
  const [r, g, b] = rgb(color).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast() {
  const css = getComputedStyle(document.documentElement);
  const [a, b] = ['--dim', '--bg'].map((v) => luminance(css.getPropertyValue(v).trim()));
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  // WCAG AA for body text
  return { ok: ratio >= 4.5, detail: `${ratio.toFixed(1)} : 1` };
}

function overflow() {
  const { scrollWidth, clientWidth } = document.documentElement;
  return { ok: scrollWidth <= clientWidth, detail: `${scrollWidth} / ${clientWidth} px` };
}

async function cv() {
  const res = await fetch(CV_PATH, { cache: 'no-store' });
  const head = new Uint8Array(await res.arrayBuffer());
  // The host answers unknown paths with index.html, so look for the PDF signature.
  const isPdf = String.fromCharCode(...head.slice(0, 4)) === '%PDF';
  return { ok: res.ok && isPdf, detail: isPdf ? `${Math.round(head.length / 1024)} KB` : `${res.status}` };
}

export const checks = { i18n, form, images, alt, contrast, overflow, cv };

export async function runCheck(id) {
  try {
    return await checks[id]();
  } catch (error) {
    return { ok: false, detail: error.message };
  }
}
