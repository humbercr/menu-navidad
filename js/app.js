/* Anthea · Christmas Wishes · menú de diciembre */
(() => {
  'use strict';

  // ───────── Configuración ─────────
  // WhatsApp de cada sede, con código de país (506) y sin signos.
  const SEDES = { Uvita: '50671717375', Perez: '50687103839' };
  const NOMBRE_SEDE = { Uvita: 'Uvita', Perez: 'Pérez' };

  const RITUALES = [
    {
      id: 'anthea-royal', nombre: 'Anthea Royal', zona: 'Cuerpo y rostro', img: 'img/royal.jpg',
      promesa: 'La experiencia más exclusiva de la colección.', precio: 49900,
      frase: 'Nuestro ritual estrella para regalarte lo mejor.', c: '#e8cd8c', t: '#33280f',
      pasos: [
        ['Masaje corporal de 60 minutos', 'Sumérgete en la relajación total con nuestras técnicas de masaje relajante que desconecta tus sentidos.'],
        ['Limpieza facial premium', 'Tu rostro limpio, fresco y descansado.'],
        ['Fotobiomodulación LED según valoración', 'Luz roja suave sobre tu piel mientras vos no hacés nada, si tu valoración lo indica.'],
        ['Exfoliación corporal', 'La piel se renueva y queda lista para recibir todo lo demás.'],
        ['Tratamiento de hidratación profunda', 'Devuelve a tu piel la suavidad y la luminosidad que el año le quitó.'],
        ['Bebida de cortesía', 'Un brindis para cerrar tu ritual.'],
      ],
    },
    {
      id: 'velvet-skin', nombre: 'Velvet Skin', zona: 'Cuerpo', img: 'img/velvet.jpg',
      promesa: 'Renovación corporal con efecto wow.', precio: 38900,
      frase: 'Una experiencia para lucir una piel suave y radiante.', c: '#eba3a8', t: '#44131f',
      pasos: [
        ['Exfoliación corporal', 'Granito a granito, la piel cansada se va.'],
        ['Sesión de sauna', 'Calor envolvente para aflojar el cuerpo entero.'],
        ['Masaje corporal hidratante', 'Manos y crema recorriendo cada músculo.'],
      ],
    },
    {
      id: 'christmas-glow', nombre: 'Christmas Glow', zona: 'Rostro', img: 'img/glow.jpg',
      promesa: 'Luminosidad facial para las fiestas.', precio: 36900,
      frase: 'Prepará tu piel para brillar esta Navidad.', c: '#f5cdb9', t: '#40262a',
      pasos: [
        ['Limpieza facial profunda', 'Empezamos de cero: una piel que respira.'],
        ['Peeling según diagnóstico', 'Elegido para tu piel, después de valorarla.'],
        ['Mascarilla iluminadora', 'El momento de cerrar los ojos mientras la piel toma luz.'],
        ['Masaje de cuello y escote', 'El final que nadie quiere que termine.'],
      ],
    },
    {
      id: 'silent-night', nombre: 'Silent Night', zona: 'Cabeza', img: 'img/silent.jpg',
      promesa: 'Desconexión profunda y serenidad.', precio: 32900,
      frase: 'Un ritual para calmar mente, cuerpo y emociones.', c: '#a5c8ea', t: '#0e2440',
      pasos: [
        ['Ritual Head Spa', 'Agua tibia cayendo sobre tu cabeza, y el mundo en silencio.'],
        ['Masaje craneofacial', 'Dedos que deshacen la tensión de la frente y la mandíbula.'],
        ['Masaje de cuello y hombros', 'Justo donde se guarda el estrés del año.'],
        ['Aromaterapia', 'Un aroma que te baja las revoluciones.'],
        ['Infusión relajante', 'Una taza caliente antes de volver al mundo.'],
      ],
    },
    {
      id: 'light-relax', nombre: 'Light & Relax', zona: 'Piernas', img: 'img/light.jpg',
      promesa: 'Ligereza y descanso para tus piernas.', precio: 34900,
      frase: 'Ideal para sentirte ligera y renovada.', c: '#aee0b9', t: '#0e4034',
      pasos: [
        ['Drenaje de piernas cansadas', 'Movimientos lentos que alivian la pesadez.'],
        ['Presoterapia según valoración', 'Presión suave por tramos, si tu valoración lo indica.'],
        ['Masaje craneal', 'Un regalo extra para la cabeza.'],
        ['Bebida refrescante', 'Algo frío para cerrar con ligereza.'],
      ],
    },
    {
      id: 'golden-christmas', nombre: 'Golden Christmas', zona: 'Cuerpo', img: 'img/golden.jpg',
      promesa: 'Ritual de relajación profunda.', precio: 35900,
      frase: 'Una pausa de bienestar para cuerpo y mente.', c: '#f2b866', t: '#452a08',
      pasos: [
        ['Masaje relajante en espalda', 'Ritmo lento, presión justa, cero prisa.'],
        ['Limpieza facial profunda', 'Tu rostro también descansa.'],
        ['Aromaterapia personalizada', 'Vos elegís el aroma de tu pausa.'],
        ['Bebida de bienvenida', 'Te recibimos con algo rico.'],
      ],
    },
  ];

  const ANTOJOS = [
    ['Apagar la cabeza', 'silent-night'],
    ['Brillar en las fiestas', 'christmas-glow'],
    ['Piel de terciopelo', 'velvet-skin'],
    ['Piernas livianas', 'light-relax'],
    ['Soltar la tensión', 'golden-christmas'],
    ['Todo. Me lo merezco', 'anthea-royal'],
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const colones = n => '₡' + cifra(n);
  const cifra = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const porId = id => RITUALES.find(r => r.id === id);
  const CORAZON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>';

  // ───────── Luces flotantes ─────────
  const luces = (() => {
    const cv = $('#luces');
    if (!cv.getContext) return { estallar() {} };
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, corriendo = true, t0 = performance.now();
    const punto = { x: 0, y: 0, tx: 0, ty: 0 };
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext('2d');
    const g = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,236,190,1)');
    g.addColorStop(.25, 'rgba(238,203,128,.55)');
    g.addColorStop(1, 'rgba(238,203,128,0)');
    sg.fillStyle = g; sg.fillRect(0, 0, 64, 64);

    const N = calma ? 0 : innerWidth < 700 ? 38 : 64;
    const flotan = Array.from({ length: N }, () => nueva(true));
    let chispas = [];
    function nueva(inicio) {
      const grande = Math.random() < .16;
      return {
        x: Math.random(), y: inicio ? Math.random() : 1.08,
        r: grande ? 14 + Math.random() * 26 : 2 + Math.random() * 5,
        v: (grande ? .006 : .014) + Math.random() * .02,
        fase: Math.random() * 6.28, vaiven: .01 + Math.random() * .03,
        a: grande ? .05 + Math.random() * .08 : .25 + Math.random() * .5,
        prof: grande ? .2 : .4 + Math.random() * .6,
      };
    }
    function medir() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function cuadro(t) {
      if (!corriendo) return;
      const dt = Math.min((t - t0) / 1000, .05); t0 = t;
      punto.x += (punto.tx - punto.x) * .04; punto.y += (punto.ty - punto.y) * .04;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of flotan) {
        p.y -= p.v * dt; p.fase += dt * .8;
        if (p.y < -.08) Object.assign(p, nueva(false));
        const x = (p.x + Math.sin(p.fase) * p.vaiven) * w + punto.x * 34 * p.prof;
        const y = p.y * h + punto.y * 24 * p.prof;
        ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.fase * 2.3));
        ctx.drawImage(sprite, x - p.r, y - p.r, p.r * 2, p.r * 2);
      }
      chispas = chispas.filter(c => c.vida > 0);
      for (const c of chispas) {
        c.vida -= dt; c.vy += 260 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vx *= .985;
        ctx.globalAlpha = Math.max(c.vida / c.total, 0);
        ctx.drawImage(sprite, c.x - c.r, c.y - c.r, c.r * 2, c.r * 2);
      }
      ctx.globalAlpha = 1;
      if (!N && !chispas.length) { corriendo = false; return; } // nada que dibujar: se detiene hasta el próximo estallido
      requestAnimationFrame(cuadro);
    }
    addEventListener('resize', medir);
    addEventListener('pointermove', e => { punto.tx = e.clientX / w - .5; punto.ty = e.clientY / h - .5; }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      corriendo = !document.hidden && (N > 0 || chispas.length > 0);
      if (corriendo) { t0 = performance.now(); requestAnimationFrame(cuadro); }
    });
    medir(); requestAnimationFrame(cuadro);
    return {
      estallar(x, y, n = 70) {
        if (!corriendo && !document.hidden) { corriendo = true; t0 = performance.now(); requestAnimationFrame(cuadro); }
        for (let i = 0; i < n; i++) {
          const ang = Math.random() * 6.28, f = 180 + Math.random() * 620, vida = .9 + Math.random() * 1.3;
          chispas.push({ x, y, vx: Math.cos(ang) * f, vy: Math.sin(ang) * f - 220, r: 3 + Math.random() * 9, vida, total: vida });
        }
      },
    };
  })();

  // ───────── Abrir WhatsApp ─────────
  // En el teléfono se abre la app de WhatsApp directamente (no una página intermedia):
  // con número va al chat de la sede; sin número, a la lista de contactos para elegir a quién enviarlo.
  const esMovil = /Android|iPhone|iPod/i.test(navigator.userAgent);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="https://wa.me/"], a[href^="https://api.whatsapp.com/send"]');
    if (!a || !esMovil) return;
    const u = new URL(a.href);
    const tel = u.hostname === 'wa.me' ? u.pathname.slice(1) : '';
    const texto = u.searchParams.get('text') || '';
    e.preventDefault();
    const oculto = () => document.hidden;
    const app = `whatsapp://send?${tel ? 'phone=' + tel + '&' : ''}text=${encodeURIComponent(texto)}`;
    a.dataset.app = app;
    location.href = app;
    // Si la app no se abrió (no está instalada), se usa el enlace web en la misma pestaña.
    setTimeout(() => { if (!oculto()) location.href = a.href; }, 2000);
  });

  // ───────── Fin de la edición ─────────
  // js/edicion.js ya decidió por la fecha: si terminó, solo quedan las luces y los botones de WhatsApp del cierre.
  // Si ese archivo no bajó, se decide acá, para que nadie pida un ritual que ya no está.
  const raiz = document.documentElement;
  if (Date.now() >= Date.parse(raiz.dataset.termina)) raiz.classList.add('edicion-terminada');
  if (raiz.classList.contains('edicion-terminada')) return;

  // ───────── Titular palabra por palabra ─────────
  (() => {
    const h = $('#titular');
    let i = 0;
    const envolver = (texto, em) => texto.split(/(\s+)/).map(p => {
      if (!p.trim()) return p ? ' ' : '';
      const dentro = em ? `<em>${p}</em>` : p;
      return `<span class="pal"><span style="--i:${i++}">${dentro}</span></span>`;
    }).join('');
    h.innerHTML = [...h.childNodes].map(n => n.nodeType === 3 ? envolver(n.textContent, false) : envolver(n.textContent, true)).join('');
  })();

  // ───────── Envoltorio ─────────
  const regalo = $('#regalo');
  let regaloT;
  function desenvolver(rapido) {
    if (regalo.classList.contains('is-open')) return;
    regalo.classList.add('is-open');
    document.body.classList.remove('is-wrapped');
    if (!rapido) luces.estallar(innerWidth / 2, innerHeight * .36, 90);
    clearTimeout(regaloT);
    regaloT = setTimeout(() => regalo.classList.add('is-gone'), rapido ? 0 : 1900);
  }
  // Volver a envolver: tocar el logo de la barra repite la entrada.
  function envolver() {
    clearTimeout(regaloT);
    scrollTo({ top: 0, behavior: 'auto' });
    regalo.classList.remove('is-gone');
    void regalo.offsetWidth;
    regalo.classList.remove('is-open');
    document.body.classList.add('is-wrapped');
    $('.barra').classList.remove('is-hidden');
    setTimeout(() => $('#abrir').focus({ preventScroll: true }), 50);
  }
  $('#abrir').addEventListener('click', () => desenvolver(false));
  $('.barra .marca').addEventListener('click', e => { e.preventDefault(); envolver(); });

  // ───────── Antojos ─────────
  const cajaAntojos = $('#antojos');
  cajaAntojos.innerHTML = ANTOJOS.map(([txt, id]) =>
    `<button class="antojo-chip" type="button" data-id="${id}" style="--c:${porId(id).c}">${txt}</button>`).join('');
  cajaAntojos.addEventListener('click', e => {
    const b = e.target.closest('.antojo-chip'); if (!b) return;
    $$('.antojo-chip').forEach(x => x.classList.toggle('is-on', x === b));
    const carta = $(`.carta[data-id="${b.dataset.id}"]`);
    $$('.carta').forEach(c => c.classList.remove('es-tuya'));
    $('#coleccion').scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => {
      centrar(RITUALES.findIndex(r => r.id === b.dataset.id));
      setTimeout(() => carta.classList.add('es-tuya'), 450);
    }, calma ? 0 : 650);
  });

  // ───────── Mazo de cartas ─────────
  const mazo = $('#mazo');
  mazo.innerHTML = RITUALES.map((r, i) => `
    <article class="carta" data-id="${r.id}" data-i="${i}" style="--c:${r.c}">
      <div class="carta__foto"><img src="${r.img}" alt="" loading="${i < 2 ? 'eager' : 'lazy'}" width="896" height="1120" draggable="false"></div>
      <div class="carta__velo"></div><div class="carta__brillo"></div>
      <span class="carta__sello">Tu ritual</span>
      <div class="carta__arriba">
        <span class="carta__num"><b>0${i + 1}</b> / 06</span>
        <span class="carta__zona">${r.zona}</span>
        <button class="corazon" type="button" data-deseo="${r.id}" aria-pressed="false" aria-label="Agregar ${r.nombre} a mis deseos">${CORAZON}</button>
      </div>
      <div class="carta__abajo">
        <h3 class="carta__nombre">${r.nombre}</h3>
        <p class="carta__promesa">${r.promesa}</p>
        <div class="carta__fila">
          <span class="carta__precio">${colones(r.precio)}</span>
          <button class="carta__ver" type="button" data-abrir="${r.id}" aria-label="Ver qué incluye ${r.nombre}">Ver el ritual <i>→</i></button>
        </div>
      </div>
    </article>`).join('');
  const cartas = $$('.carta', mazo);
  const puntos = $('#puntos');
  puntos.innerHTML = RITUALES.map(() => '<span></span>').join('');
  let activa = -1, pendiente = false;

  function medirMazo() {
    pendiente = false;
    const caja = mazo.getBoundingClientRect(), centro = caja.left + caja.width / 2;
    let mejor = 0, menor = Infinity;
    cartas.forEach((c, i) => {
      const p = ((caja.left + c.offsetLeft - mazo.scrollLeft + c.offsetWidth / 2) - centro) / c.offsetWidth;
      const pc = Math.max(-1.4, Math.min(1.4, p));
      c.style.setProperty('--p', pc.toFixed(3));
      c.style.setProperty('--d', Math.min(Math.abs(p), 1).toFixed(3));
      c.style.setProperty('--q', (Math.sign(pc) * Math.min(pc * pc, 1.4)).toFixed(3)); // el acercamiento crece al alejarse del centro
      c.style.zIndex = Math.round((1.6 - Math.min(Math.abs(p), 1.5)) * 10);
      if (Math.abs(p) < menor) { menor = Math.abs(p); mejor = i; }
    });
    if (mejor !== activa) activar(mejor);
  }
  function activar(i) {
    activa = i;
    const r = RITUALES[i];
    cartas.forEach((c, j) => { c.classList.toggle('is-activa', j === i); if (j !== i && !fino) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--rz', '0deg'); } });
    $$('span', puntos).forEach((s, j) => s.classList.toggle('is-on', j === i));
    $('#cuentaN').textContent = '0' + (i + 1);
    document.body.style.setProperty('--tinte', r.t);
    document.body.style.setProperty('--acento', r.c);
  }
  function centrar(i, suave = true) {
    i = Math.max(0, Math.min(RITUALES.length - 1, i));
    const c = cartas[i];
    mazo.scrollTo({ left: c.offsetLeft - (mazo.clientWidth - c.offsetWidth) / 2, behavior: suave && !calma ? 'smooth' : 'auto' });
  }
  const pedirMedida = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(medirMazo); } };
  mazo.addEventListener('scroll', pedirMedida, { passive: true });
  addEventListener('resize', pedirMedida);
  $('#antes').addEventListener('click', () => centrar(activa - 1));
  $('#despues').addEventListener('click', () => centrar(activa + 1));
  mazo.addEventListener('keydown', e => {
    if (e.target !== mazo) return;
    if (e.key === 'ArrowRight') { centrar(activa + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { centrar(activa - 1); e.preventDefault(); }
  });

  // Arrastrar con el ratón
  let arrastre = null, huboArrastre = false;
  mazo.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    arrastre = { x: e.clientX, s: mazo.scrollLeft, movio: false };
  });
  addEventListener('pointermove', e => {
    if (!arrastre) return;
    const dx = e.clientX - arrastre.x;
    if (!arrastre.movio && Math.abs(dx) > 6) { arrastre.movio = true; mazo.classList.add('is-drag'); }
    if (arrastre.movio) mazo.scrollLeft = arrastre.s - dx;
  });
  addEventListener('pointerup', () => {
    if (!arrastre) return;
    huboArrastre = arrastre.movio;
    if (arrastre.movio) { mazo.classList.remove('is-drag'); centrar(activa); }
    arrastre = null;
    setTimeout(() => { huboArrastre = false; }, 0);
  });

  // Inclinación y brillo con el puntero
  if (fino && !calma) {
    cartas.forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--rx', ((.5 - y) * 7).toFixed(2) + 'deg');
        c.style.setProperty('--rz', ((x - .5) * 1.6).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--rz', '0deg'); });
    });
  }

  // En pantallas táctiles no hay puntero que incline la carta: la del frente se mece sola,
  // la luz la recorre y todo el mazo se ladea con la velocidad del dedo.
  if (!fino && !calma) {
    let visible = false, sPrev = mazo.scrollLeft, inercia = 0, vivo = false;
    const vida = t => {
      if (!visible || document.hidden) { vivo = false; return; }
      const v = mazo.scrollLeft - sPrev; sPrev = mazo.scrollLeft;
      inercia += (Math.max(-9, Math.min(9, v * .22)) - inercia) * .18;
      mazo.style.setProperty('--iz', inercia.toFixed(2) + 'deg');
      const c = cartas[activa], s = t / 1000;
      if (c) {
        c.style.setProperty('--rx', (Math.sin(s * 1.1) * 4.5).toFixed(2) + 'deg');
        c.style.setProperty('--rz', (Math.cos(s * .8) * 1.3).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (50 + Math.sin(s * .7) * 45).toFixed(1) + '%');
        c.style.setProperty('--my', (30 + Math.cos(s * .9) * 30).toFixed(1) + '%');
      }
      requestAnimationFrame(vida);
    };
    new IntersectionObserver(es => {
      visible = es[0].isIntersecting;
      if (visible && !vivo) { vivo = true; sPrev = mazo.scrollLeft; requestAnimationFrame(vida); }
    }, { threshold: .1 }).observe(mazo);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !vivo) { vivo = true; requestAnimationFrame(vida); } });
  }

  mazo.addEventListener('click', e => {
    if (huboArrastre) return;
    const cz = e.target.closest('[data-deseo]');
    if (cz) { alternarDeseo(cz.dataset.deseo, e); return; }
    const carta = e.target.closest('.carta'); if (!carta) return;
    const i = +carta.dataset.i;
    if (i !== activa && !e.target.closest('[data-abrir]')) { centrar(i); return; }
    abrirFicha(carta.dataset.id);
  });

  // ───────── Deseos ─────────
  let deseos = new Set();
  try { deseos = new Set(JSON.parse(localStorage.getItem('anthea-deseos') || '[]').filter(porId)); } catch {}
  const guardar = () => { try { localStorage.setItem('anthea-deseos', JSON.stringify([...deseos])); } catch {} };

  function alternarDeseo(id, ev) {
    const r = porId(id), entra = !deseos.has(id);
    entra ? deseos.add(id) : deseos.delete(id);
    guardar(); pintarDeseos();
    if (entra) {
      if (ev && !calma) chispear(ev.clientX, ev.clientY);
      const b = $('#deseosBtn'); b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta');
      avisar(`${r.nombre} está en tus deseos`);
    } else avisar(`Quitaste ${r.nombre}`);
  }
  function chispear(x, y) {
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('i'), a = (i / 12) * 6.28, d = 36 + Math.random() * 46;
      s.className = 'chispa';
      s.style.cssText = `left:${x - 3}px;top:${y - 3}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      document.body.append(s);
      setTimeout(() => s.remove(), 900);
    }
  }
  function pintarDeseos() {
    $$('[data-deseo]').forEach(b => {
      const on = deseos.has(b.dataset.deseo);
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
    $('#deseosNum').textContent = deseos.size;
    $('#deseosBtn').classList.toggle('has', deseos.size > 0);
    $('#cierreLista').textContent = deseos.size ? `Ver mi lista de deseos (${deseos.size})` : 'Ver mi lista de deseos';
    if (fichaId) pintarBotonDeseo();
    pintarLista();
  }
  let avisoT;
  function avisar(txt) {
    const a = $('#aviso'); a.textContent = txt; a.classList.add('is-on');
    clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('is-on'), 2200);
  }

  // ───────── Mensajes ─────────
  const wa = (texto, sede) => (sede ? `https://wa.me/${SEDES[sede]}?text=` : 'https://api.whatsapp.com/send?text=') + encodeURIComponent(texto);
  const enlace = id => 'https://antheacr.com/menu-navidad' + (id ? '#' + id : '');
  const msjQuiero = (r, sede) => `Hola Anthea 🌿 Quiero el ritual *${r.nombre}* (${colones(r.precio)}) del menú Christmas Wishes, en la sede de ${NOMBRE_SEDE[sede]}. ¿Me ayudan a agendarlo?`;
  const msjLista = sede => `Hola Anthea 🌿 Esta es mi lista de deseos del menú Christmas Wishes, para la sede de ${NOMBRE_SEDE[sede]}:\n${RITUALES.filter(r => deseos.has(r.id)).map(r => `• ${r.nombre} · ${colones(r.precio)}`).join('\n')}\n¿Me ayudan a agendar?`;
  const msjIndirecta = rs => {
    const cuales = rs.map(r => `*${r.nombre}*`).join(rs.length === 2 ? ' o ' : ', ');
    return `Indirecta de diciembre 🎁 Ya sé qué quiero: ${cuales} en Anthea Salud & Estética.${rs.length === 1 ? ' ' + rs[0].promesa : ''} ${enlace(rs.length === 1 ? rs[0].id : '')}`.trim();
  };

  // ───────── Ficha ─────────
  const ficha = $('#ficha'), hoja = $('#fichaHoja');
  let fichaId = null, focoPrevio = null, cuentaRaf;

  function llenarFicha(id) {
    const r = porId(id), i = RITUALES.indexOf(r);
    fichaId = id;
    ficha.style.setProperty('--tinte', r.t); ficha.style.setProperty('--acento', r.c);
    $('#fichaImg').src = r.img;
    $('#fichaZona').textContent = `${r.zona} · 0${i + 1} de 06`;
    $('#fichaNombre').textContent = r.nombre;
    $('#fichaPromesa').textContent = r.promesa;
    $('#fichaPasos').innerHTML = r.pasos.map(([t, d], n) => `<li class="paso" style="--i:${n}"><div><h4>${t}</h4><p>${d}</p></div></li>`).join('');
    $('#fichaFrase').textContent = r.frase;
    for (const s in SEDES) $('#ficha' + s).href = wa(msjQuiero(r, s), s);
    const a = RITUALES[(i + RITUALES.length - 1) % RITUALES.length], s = RITUALES[(i + 1) % RITUALES.length];
    $('#fichaAntes').innerHTML = `← Anterior<b>${a.nombre}</b>`; $('#fichaAntes').dataset.id = a.id;
    $('#fichaDespues').innerHTML = `Siguiente →<b>${s.nombre}</b>`; $('#fichaDespues').dataset.id = s.id;
    $('#fichaIndirecta').href = wa(msjIndirecta([r]), null);
    pintarBotonDeseo();
    contar(r.precio);
  }
  function pintarBotonDeseo() {
    const on = deseos.has(fichaId), b = $('#fichaDeseo');
    b.textContent = on ? 'En mis deseos ✓' : 'Agregar a mis deseos';
    b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
  }
  function contar(hasta) {
    cancelAnimationFrame(cuentaRaf);
    const el = $('#fichaPrecio');
    if (calma) { el.textContent = cifra(hasta); return; }
    const ini = performance.now() + 500, dur = 1300;
    el.textContent = cifra(0);
    const paso = t => {
      const k = Math.max(0, Math.min(1, (t - ini) / dur)), e = 1 - Math.pow(1 - k, 4);
      el.textContent = cifra(Math.round(hasta * e / 100) * 100);
      if (k < 1) cuentaRaf = requestAnimationFrame(paso); else el.textContent = cifra(hasta);
    };
    cuentaRaf = requestAnimationFrame(paso);
  }
  function abrirFicha(id, sinHistoria) {
    if (!porId(id)) return;
    focoPrevio = document.activeElement;
    llenarFicha(id);
    centrar(RITUALES.indexOf(porId(id)), false);
    ficha.hidden = false; hoja.scrollTop = 0; $('.ficha__cuerpo').scrollTop = 0;
    document.body.classList.add('is-locked');
    void ficha.offsetWidth;
    ficha.classList.add('is-open');
    if (!sinHistoria) history.pushState({ ritual: id }, '', '#' + id);
    $('.ficha__cerrar', ficha).focus({ preventScroll: true });
  }
  function cerrarFicha(desdeHistoria) {
    if (ficha.hidden) return;
    ficha.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    fichaId = null;
    setTimeout(() => { if (!ficha.classList.contains('is-open')) ficha.hidden = true; }, calma ? 420 : 760);
    if (!desdeHistoria) {
      if (history.state && history.state.ritual) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
    }
    focoPrevio && focoPrevio.focus && focoPrevio.focus({ preventScroll: true });
  }
  function cambiarFicha(id) {
    llenarFicha(id);
    history.replaceState({ ritual: id }, '', '#' + id);
    centrar(RITUALES.indexOf(porId(id)), false);
    hoja.scrollTo({ top: 0, behavior: 'auto' }); $('.ficha__cuerpo').scrollTop = 0;
    hoja.classList.remove('cambia'); ficha.classList.remove('is-open');
    void hoja.offsetWidth;
    hoja.classList.add('cambia'); ficha.classList.add('is-open');
  }
  ficha.addEventListener('click', e => { if (e.target.closest('[data-cerrar]')) cerrarFicha(); });
  $('#fichaAntes').addEventListener('click', e => cambiarFicha(e.currentTarget.dataset.id));
  $('#fichaDespues').addEventListener('click', e => cambiarFicha(e.currentTarget.dataset.id));
  $('#fichaDeseo').addEventListener('click', e => alternarDeseo(fichaId, e));
  addEventListener('popstate', () => {
    const id = location.hash.slice(1);
    if (porId(id)) abrirFicha(id, true); else cerrarFicha(true);
  });

  // ───────── Lista ─────────
  const lista = $('#lista');
  function pintarLista() {
    const mios = RITUALES.filter(r => deseos.has(r.id));
    $('#listaItems').innerHTML = mios.map((r, i) => `
      <li style="--i:${i}"><img src="${r.img}" alt="" width="58" height="68">
        <div><b>${r.nombre}</b><small>${colones(r.precio)}</small></div>
        <button type="button" data-quitar="${r.id}" aria-label="Quitar ${r.nombre}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></li>`).join('');
    $('#listaVacia').hidden = mios.length > 0;
    $('#listaAcciones').hidden = mios.length === 0;
    for (const s in SEDES) $('#lista' + s).href = wa(msjLista(s), s);
    if (mios.length) $('#listaIndirecta').href = wa(msjIndirecta(mios), null);
  }
  function abrirLista() {
    focoPrevio = document.activeElement;
    pintarLista(); lista.hidden = false; document.body.classList.add('is-locked');
    void lista.offsetWidth; lista.classList.add('is-open');
    $('.ficha__cerrar', lista).focus({ preventScroll: true });
  }
  function cerrarLista() {
    if (lista.hidden) return;
    lista.classList.remove('is-open');
    if (ficha.hidden) document.body.classList.remove('is-locked');
    setTimeout(() => { if (!lista.classList.contains('is-open')) lista.hidden = true; }, calma ? 370 : 660);
    focoPrevio && focoPrevio.focus && focoPrevio.focus({ preventScroll: true });
  }
  $('#deseosBtn').addEventListener('click', abrirLista);
  $('#cierreLista').addEventListener('click', abrirLista);
  lista.addEventListener('click', e => {
    if (e.target.closest('[data-cerrar-lista]')) return cerrarLista();
    const q = e.target.closest('[data-quitar]'); if (q) alternarDeseo(q.dataset.quitar);
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!lista.hidden) cerrarLista(); else if (!ficha.hidden) cerrarFicha();
  });

  // ───────── Aparición, barra e imán ─────────
  $$('main section, .pie').forEach(sec => $$('[data-ver]', sec).forEach((el, n) => el.style.setProperty('--n', n)));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
    $$('[data-ver]').forEach(el => io.observe(el));
  } else $$('[data-ver]').forEach(el => el.classList.add('is-in'));

  let yPrev = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    $('.barra').classList.toggle('is-hidden', y > yPrev && y > 240);
    yPrev = y;
  }, { passive: true });

  if (fino && !calma) {
    $$('[data-iman]').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .32}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  // ───────── Arranque ─────────
  pintarDeseos();
  centrar(0, false);
  requestAnimationFrame(medirMazo);
  const inicial = location.hash.slice(1);
  if (porId(inicial)) { desenvolver(true); history.replaceState({ ritual: inicial }, '', '#' + inicial); abrirFicha(inicial, true); }
  else if (new URLSearchParams(location.search).has('directo')) desenvolver(true);
})();
