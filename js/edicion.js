/* Anthea · Christmas Wishes · hasta cuándo se ve el menú de diciembre.
   Va en el <head> y sin "defer" a propósito: marca <html> antes de que se pinte nada, así en enero no asoma el menú.
   El cierre está escrito en index.html (#fin) y css/styles.css muestra uno u otro según esa marca. */
(() => {
  'use strict';

  // ÚNICO lugar con la fecha: data-termina, en la etiqueta <html> de index.html (app.js también la lee, por si este
  // archivo no baja). Lleva la hora de Costa Rica (-06:00), así que da igual la zona horaria del teléfono.
  // Para reabrir el año que viene: poné ahí 2028-01-01T00:00:00-06:00, revisá rituales y precios en app.js y publicá.
  // El menú vuelve a verse apenas se publica.
  const raiz = document.documentElement;
  const TERMINA = Date.parse(raiz.dataset.termina);
  const termino = () => Date.now() >= TERMINA;
  let cerrada = false;
  function cerrar() {
    cerrada = true;
    raiz.classList.add('edicion-terminada');
    document.title = 'Christmas Wishes · La edición de diciembre terminó · Anthea Salud & Estética';
  }
  if (termino()) { cerrar(); return; }

  // La página quedó abierta: pasa al cierre a la medianoche, o al volver a ella si estaba en segundo plano.
  // No recarga, así también funciona sin señal.
  let reloj;
  function revisar() {
    clearTimeout(reloj);
    if (cerrada) return;
    if (!termino()) { reloj = setTimeout(revisar, Math.min(TERMINA - Date.now(), 30000) || 30000); return; }
    cerrar();
    scrollTo({ top: 0, behavior: 'instant' });
    const titulo = document.getElementById('finTitulo');
    if (titulo) titulo.focus({ preventScroll: true }); // el lector de pantalla anuncia el cambio
  }
  revisar();
  document.addEventListener('visibilitychange', revisar);
  addEventListener('pageshow', revisar);
  addEventListener('focus', revisar);
  // Si el reloj se atrasó (aparato dormido), el primer toque no pide nada: pasa al cierre.
  addEventListener('click', e => {
    if (cerrada || !termino()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    revisar();
  }, true);
})();
