// Si el panel responde, manda su carta; si no, se usa esta.
const MENU = window.DATOS?.menu || {
 "0": {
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
 "1": {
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
 "2": {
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
 "3": {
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
 "4": {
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
// Portada: el primer producto con foto de cada categoría y luego los que sigan. Tres van en la barra y tres abajo. Salen de la carta, así el precio nunca queda distinto.
const conFoto = Object.values(MENU).map(c => c.items.filter(i => i.img));
const todos = Object.values(MENU).map(c => c.items);
const elegidos = [...conFoto.map(l => l[0]), ...conFoto.flatMap(l => l.slice(1)), ...todos.map(l => l[0]), ...todos.flat()].filter((i, n, todos) => i && todos.indexOf(i) === n);
for (const i of elegidos.slice(0, 3)) {
  const li = crear('li', ''); li.append(crear('span', '', i.n)); if (i.p) li.append(crear('span', 'price', precio(i.p)));
  document.getElementById('barra').append(li);
}
for (const i of elegidos.slice(3, 6).filter(i => i.img)) {
  const li = crear('li', ''), a = crear('a', ''), im = crear('img', '');
  a.href = '#carta'; ponerFoto(im, i.img);
  a.append(im, crear('span', 'name', i.n), crear('span', 'price', precio(i.p)));
  li.append(a);
  document.getElementById('destacados').append(li);
}
if (!document.querySelector('#destacados li')) document.getElementById('destacados').closest('.bloque').hidden = true;
if (document.documentElement.classList.contains('anda')) {
  // Los bloques suben suave la primera vez que se ven, uno tras otro dentro de su grupo.
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px' });
  for (const e of document.querySelectorAll('.salida .titular,.destacados li,.par>*,.velo h2,.cuidados>div,.galeria img,#lista h2,.menu-item,.resenas figure')) {
    e.style.setProperty('--i', [...e.parentNode.children].indexOf(e) % 4);
    e.classList.add('sube'); io.observe(e);
  }
  // El recorrido lo mueve el navegador. Los que aún no saben (iPhone antes de iOS 26, Firefox) lo reciben desde aquí.
  if (!CSS.supports('animation-timeline: view()')) {
    const camino = document.querySelector('.camino'), escenario = camino.firstElementChild;
    const avanzar = () => camino.style.setProperty('--p', Math.min(1, Math.max(0, scrollY / (camino.offsetHeight - escenario.offsetHeight || 1))));
    addEventListener('scroll', avanzar, { passive: true }); avanzar();
  }
}
