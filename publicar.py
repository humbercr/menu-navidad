#!/usr/bin/env python3
"""Arma publicar/<carpeta>/: solo lo que se sube, con rutas absolutas.

Uso:  python3 publicar.py                                   (antheacr.com/menu-navidad)
      python3 publicar.py https://regalo.antheacr.com/menu  (otra dirección)
"""
import re, shutil, sys
from pathlib import Path
from urllib.parse import urlparse

RAIZ = Path(__file__).parent
URL_FUENTE = 'https://antheacr.com/menu-navidad'           # la que está escrita en index.html y app.js
URL = (sys.argv[1] if len(sys.argv) > 1 else URL_FUENTE).rstrip('/')
ruta = urlparse(URL).path.strip('/')
assert URL.startswith('https://') and ruta, 'La dirección debe ser https y tener una carpeta, ej. https://antheacr.com/menu-navidad'
BASE = f'/{ruta}/'
SALIDA = RAIZ / 'publicar' / ruta

shutil.rmtree(RAIZ / 'publicar', ignore_errors=True)
for carpeta in ('css', 'js', 'img', 'fonts'):
    shutil.copytree(RAIZ / carpeta, SALIDA / carpeta, ignore=shutil.ignore_patterns('.*'))

html = (RAIZ / 'index.html').read_text().replace(URL_FUENTE, URL)
html = re.sub(r'(href|src)="(css|js|img|fonts)/', rf'\1="{BASE}\2/', html)
(SALIDA / 'index.html').write_text(html)

js = (SALIDA / 'js' / 'app.js').read_text().replace(URL_FUENTE, URL)
js, n = re.subn(r"img: 'img/", f"img: '{BASE}img/", js)
assert n == 6, n
(SALIDA / 'js' / 'app.js').write_text(js)

archivos = [f for f in SALIDA.rglob('*') if f.is_file()]
print(f'publicar/{ruta} listo para {URL}: {len(archivos)} archivos, {sum(f.stat().st_size for f in archivos) / 1024:.0f} KB')
