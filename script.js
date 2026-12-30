// Si el panel responde, manda su carta; si no, se usa esta.
const MENU = window.DATOS?.menu || {
 "promociones": {
  "label": "Promociones",
  "items": [
   {
    "n": "Café + media luna",
    "d": "",
    "p": 3700,
    "img": "q-169.webp"
   },
   {
    "n": "Café + pastel del día",
    "d": "",
    "p": 5700,
    "img": "q-303.webp"
   },
   {
    "n": "Café + jamón y queso",
    "d": "En croissant o ciabatta",
    "p": 5900,
    "img": "q-172.webp"
   },
   {
    "n": "Brunch Primmo",
    "d": "Sándwich, iced tea, café y bollería",
    "p": 10500,
    "img": "q-224.webp"
   }
  ]
 },
 "cafe": {
  "label": "Café y chocolate",
  "items": [
   {
    "n": "Espresso",
    "d": "",
    "p": 1900
   },
   {
    "n": "Americano",
    "d": "",
    "p": 2300
   },
   {
    "n": "Capuccino",
    "d": "",
    "p": 2900
   },
   {
    "n": "Flat white",
    "d": "",
    "p": 3400
   },
   {
    "n": "Latte",
    "d": "",
    "p": 3500
   },
   {
    "n": "Mocaccino",
    "d": "",
    "p": 3900
   },
   {
    "n": "Nutella vienés",
    "d": "Con chantilly y avellanas",
    "p": 4700,
    "img": "q-131.webp"
   },
   {
    "n": "Matcha latte",
    "d": "",
    "p": 3200,
    "img": "q-165.webp"
   }
  ]
 },
 "pasteleria": {
  "label": "Pastelería",
  "items": [
   {
    "n": "Media luna clásica",
    "d": "",
    "p": 1700,
    "img": "q-89.webp"
   },
   {
    "n": "Roll de canela",
    "d": "",
    "p": 3200,
    "img": "q-98.webp"
   },
   {
    "n": "Brownie",
    "d": "Tibio, con crema",
    "p": 3900,
    "img": "q-107.webp"
   },
   {
    "n": "Pie de limón",
    "d": "",
    "p": 4500
   },
   {
    "n": "Torta choco manjar",
    "d": "",
    "p": 5500
   }
  ]
 },
 "sandwiches": {
  "label": "Sándwiches",
  "items": [
   {
    "n": "Croissant caprese",
    "d": "",
    "p": 5200,
    "img": "q-149.webp"
   },
   {
    "n": "Mechada y queso",
    "d": "",
    "p": 5700,
    "img": "q-148.webp"
   },
   {
    "n": "Chicken blue cheese",
    "d": "Pollo, mostaza miel y queso azul",
    "p": 5900,
    "img": "q-150.webp"
   }
  ]
 },
 "frios": {
  "label": "Fríos",
  "items": [
   {
    "n": "Iced tea del día",
    "d": "",
    "p": 2900,
    "img": "q-123.webp"
   },
   {
    "n": "Cocorange coffee",
    "d": "Espresso, naranja y coco",
    "p": 4500,
    "img": "q-58.webp"
   },
   {
    "n": "Espresso & tonic",
    "d": "",
    "p": 4700,
    "img": "q-59.webp"
   }
  ]
 }
};
const crear = (tag, clase, texto) => { const e = document.createElement(tag); e.className = clase; if (texto) e.textContent = texto; return e; };
// Las fotos propias tienen versión liviana (.webp) y una chica para la lista; las que sube el dueño vienen con su enlace completo.
const ponerFoto = (im, f, carpeta = '') => {
  im.alt = ''; im.loading = 'lazy';
  if (/^https?:/.test(f)) { im.src = f; return; }
  im.onerror = () => { im.onerror = null; im.src = 'fotos/' + f; };
  im.src = 'fotos/' + carpeta + f.replace(/\.jpe?g$/, '.webp');
};
const precio = p => p ? '$' + p.toLocaleString('es-CL') : 'Consultar';
for (const c of Object.values(MENU)) {
  const ul = crear('ul', 'productos');
  for (const i of c.items) {
    const li = crear('li', i.img ? 'menu-item' : 'menu-item sin-foto');
    if (i.img) {
      const im = crear('img', '');
      ponerFoto(im, i.img, 'mini/'); im.width = im.height = 88;
      li.append(im);
    }
    const t = crear('div', ''); t.append(crear('h3', 'name', i.n)); if (i.d) t.append(crear('p', 'desc', i.d));
    li.append(t, crear('span', 'price', precio(i.p)));
    ul.append(li);
  }
  document.getElementById('lista').append(crear('h2', '', c.label), ul);
}
// Portada: una tira con los productos con foto de cada parte de la carta. Parte por lo que viene a esa hora: desayuno, almuerzo o algo dulce.
const partes = Object.values(MENU).map(c => ({ label: c.label, items: c.items.filter(i => i.img).slice(0, 6) })).filter(c => c.items.length);
const hora = +new Intl.DateTimeFormat('en-GB', { hour: 'numeric', timeZone: 'America/Santiago' }).format();
const [frase, busca] = hora < 12 ? ['Para empezar el día', /promo|desayuno/i] : hora < 16 ? ['Para la hora de almuerzo', /s[aá]ndwich|almuerzo/i] : ['Para la tarde', /pastel|dulce|torta/i];
const tira = document.getElementById('destacados'), fichas = document.getElementById('fichas');
function servir(parte) {
  tira.replaceChildren(...parte.items.map((i, n) => {
    const li = crear('li', ''), a = crear('a', ''), im = crear('img', ''), marco = crear('span', 'foto');
    a.href = '#carta'; ponerFoto(im, i.img); marco.append(im); li.style.setProperty('--i', n);
    a.append(marco, crear('span', 'name', i.n), crear('span', 'price', precio(i.p)));
    li.append(a);
    return li;
  }));
  tira.scrollLeft = 0;
  for (const b of fichas.children) b.setAttribute('aria-pressed', b.textContent === parte.label);
}
if (partes.length) {
  for (const p of partes) { const b = crear('button', '', p.label); b.type = 'button'; b.onclick = () => servir(p); fichas.append(b); }
  const deAhora = partes.find(p => busca.test(p.label));
  if (deAhora) document.getElementById('momento').textContent = frase;
  servir(deAhora || partes[0]);
  const b = fichas.querySelector('[aria-pressed=true]'); fichas.scrollLeft = b.offsetLeft - 20;
} else tira.closest('.bloque').hidden = true;
// Pizarra: si el dueño cargó los fondos de hoy en su panel, se escriben con nombre.
const deHoy = window.DATOS?.almuerzo?.platos;
if (deHoy) {
  const ul = crear('ul', '');
  for (const i of deHoy) {
    const li = crear('li', '');
    if (i.img) { const im = crear('img', ''); ponerFoto(im, i.img); li.append(im); }
    li.append(crear('span', '', i.n + (i.d ? ', ' + i.d[0].toLowerCase() + i.d.slice(1) : '') + (i.p ? ' ' + precio(i.p) : ''))); ul.append(li);
  }
  document.getElementById('hoy').replaceChildren(crear('h3', '', 'Fondos de hoy'), ul);
  const b = document.getElementById('fondo');
  b.textContent = 'Pedir mi almuerzo'; b.href = 'https://wa.me/56941465658?text=' + encodeURIComponent('Hola, quiero pedir almuerzo para hoy');
}
if (document.documentElement.classList.contains('anda')) {
  // Los bloques suben suave la primera vez que se ven, uno tras otro dentro de su grupo.
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
  for (const e of document.querySelectorAll('.salida .titular,.fichas,.par>*,.club h2,.cuidados>div,.galeria img,#lista h2,.menu-item,.resenas figure')) {
    e.style.setProperty('--i', [...e.parentNode.children].indexOf(e) % 4);
    e.classList.add('sube'); io.observe(e);
  }
  // La pizarra se escribe y los cuadros del club se juntan recién cuando se llega a ellos.
  for (const [q, clase] of [['.pizarra', 'escrita'], ['.club', 'llena']]) {
    const e = document.querySelector(q);
    const p = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { e.classList.add(clase); p.disconnect(); } }, { rootMargin: '0px 0px -30% 0px' });
    p.observe(e);
  }
}
