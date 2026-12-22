// Home de Nexora: menú, QR de partículas, demo del menú, copiar mail y progreso de scroll.
{
  // Menú en celular
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (btn && menu) {
    const cerrar = () => { menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const abierto = menu.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', String(abierto));
    });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('abierto')) { cerrar(); btn.focus(); }
    });
  }

  // QR de partículas (dibujado con puntos, siempre igual gracias a una semilla fija)
  const svg = document.getElementById('qr');
  if (svg) {
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const N = 25, size = 440, off = 70, cell = size / N;
    const dots = [];
    const enFinder = (x, y) => [[0, 0], [N - 7, 0], [0, N - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
    const finder = (x, y) => {
      for (const [fx, fy] of [[0, 0], [N - 7, 0], [0, N - 7]]) {
        const dx = x - fx, dy = y - fy;
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) continue;
        const borde = dx === 0 || dy === 0 || dx === 6 || dy === 6;
        const centro = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
        return borde || centro;
      }
      return false;
    };
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const cx = off + x * cell + cell / 2, cy = off + y * cell + cell / 2;
        if (enFinder(x, y)) {
          if (finder(x, y)) dots.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(cell * 0.36).toFixed(1)}" fill="#e4ff5c"/>`);
        } else if (rnd() < 0.42) {
          const r = cell * (0.16 + rnd() * 0.22);
          const o = (0.35 + rnd() * 0.65).toFixed(2);
          const tw = rnd() < 0.15 ? ` class="p" style="animation-delay:${(rnd() * 4).toFixed(1)}s"` : '';
          dots.push(`<circle${tw} cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="#a9b8ff" opacity="${o}"/>`);
        }
      }
    }
    // Partículas sueltas alrededor
    for (let i = 0; i < 150; i++) {
      const ang = rnd() * Math.PI * 2, dist = 230 + rnd() * 60;
      const cx = 290 + Math.cos(ang) * dist * (0.8 + rnd() * 0.4);
      const cy = 290 + Math.sin(ang) * dist * (0.8 + rnd() * 0.4);
      if (cx < 4 || cy < 4 || cx > 576 || cy > 576) continue;
      const tw = rnd() < 0.3 ? ` class="p" style="animation-delay:${(rnd() * 4).toFixed(1)}s"` : '';
      dots.push(`<circle${tw} cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(1 + rnd() * 2).toFixed(1)}" fill="#8b95bd" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`);
    }
    svg.innerHTML = dots.join('');
  }

  // Demo del menú (ejemplo con precios ilustrativos)
  const MENU = {
    cafes: [['Flat white', 'Doble shot, leche texturizada', 4200], ['Cortado', 'El de siempre', 3100], ['Café con leche', 'En taza grande', 3600], ['Americano', 'Suave y largo', 3000]],
    tostados: [['Tostado J&Q', 'Pan de miga, al plato', 5900], ['Tostado de campo', 'Jamón crudo y queso', 7200], ['Avocado toast', 'Pan de masa madre', 6800], ['Tostadas', 'Con manteca y mermelada', 3500]],
    dulces: [['Medialunas x2', 'De manteca, del día', 2400], ['Budín de limón', 'Porción casera', 2900], ['Alfajor de maicena', 'Con coco', 1800], ['Cheesecake', 'Frutos rojos', 5200]]
  };
  const lista = document.getElementById('items');
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pintar = (cat) => {
    if (!lista) return;
    lista.innerHTML = MENU[cat].map(([n, d, p]) =>
      `<li class="item"><span class="foto"></span><div><strong>${esc(n)}</strong><small>${esc(d)}</small></div><span class="precio">$ ${p.toLocaleString('es-AR')}</span></li>`
    ).join('');
  };
  document.querySelectorAll('.cats button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('.cats button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    pintar(b.dataset.cat);
  }));
  pintar('cafes');

  // Copiar mail
  const copiar = document.getElementById('copiar');
  if (copiar) {
    const etiqueta = copiar.querySelector('span');
    copiar.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copiar.dataset.mail);
        etiqueta.textContent = '✓ COPIADO';
      } catch {
        etiqueta.textContent = 'SELECCIONALO Y COPIALO';
      }
      setTimeout(() => { etiqueta.textContent = '⧉ COPIAR'; }, 2000);
    });
  }

  // Progreso de scroll (barra lima a la derecha)
  const barra = document.getElementById('barra');
  if (barra) {
    const total = 420 - 90;
    const mover = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      barra.style.transform = `translateY(${(p * total).toFixed(0)}px)`;
    };
    addEventListener('scroll', mover, { passive: true });
    mover();
  }
}
