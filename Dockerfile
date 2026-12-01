# Menú de diciembre de Anthea: página estática servida con nginx.
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/seguridad.conf /etc/nginx/seguridad.conf
COPY index.html /usr/share/nginx/html/
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY img /usr/share/nginx/html/img
COPY fonts /usr/share/nginx/html/fonts
# Sello de versión: cambia cuando cambian estilos, script o fotos, y obliga al teléfono a pedir lo nuevo.
RUN cd /usr/share/nginx/html && V=$(cat css/* js/* img/* | md5sum | cut -c1-10) \
 && sed -i "s/?v=dev/?v=$V/g" index.html \
 && sed -i "s#img: 'img/\([a-z]*\)\.jpg'#img: 'img/\1.jpg?v=$V'#g" js/app.js \
 && grep -q "v=$V" index.html && nginx -t
EXPOSE 80
