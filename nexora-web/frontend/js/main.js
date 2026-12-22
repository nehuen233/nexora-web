// Menú en celular
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', String(abierto));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) {
      menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); btn.focus();
    }
  });
}

// Calculador de precio del QR (solo en qr-para-negocios.html)
(() => {
  const f = document.getElementById('calc');
  if (!f) return;
  const PRECIO_QR = 20000, PRECIO_FICHA = 5000;
  const cant = document.getElementById('calc-cant');
  const ficha = document.getElementById('calc-ficha');
  const money = (n) => '$' + n.toLocaleString('es-AR');
  const leer = () => {
    const n = parseInt(cant.value, 10);
    return Number.isFinite(n) ? Math.min(99, Math.max(1, n)) : 1;
  };
  const pintar = () => {
    const n = leer();
    const conFicha = ficha.checked;
    const total = n * PRECIO_QR + (conFicha ? PRECIO_FICHA : 0);
    document.getElementById('calc-n').textContent = n;
    document.getElementById('calc-qr').textContent = money(n * PRECIO_QR);
    document.getElementById('calc-fr').hidden = !conFicha;
    document.getElementById('calc-total').textContent = money(total);
    const msg = `Hola Nexora, quiero ${n} QR${conFicha ? ' y que me creen la ficha de Google' : ''}. Total estimado: ${money(total)}.`;
    document.getElementById('calc-wa').href = 'https://wa.me/541134259272?text=' + encodeURIComponent(msg);
  };
  f.addEventListener('submit', (e) => e.preventDefault());
  f.querySelectorAll('.qb').forEach((b) => b.addEventListener('click', () => {
    cant.value = Math.min(99, Math.max(1, leer() + Number(b.dataset.d)));
    pintar();
  }));
  cant.addEventListener('input', pintar);
  cant.addEventListener('blur', () => { cant.value = leer(); pintar(); });
  ficha.addEventListener('change', pintar);
  pintar();
})();
