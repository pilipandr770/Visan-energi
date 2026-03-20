# ── Build stage ──────────────────────────────────────────
# Используем официальный образ nginx на базе Alpine (минимальный, ~23 MB)
FROM nginx:1.27-alpine

# Удаляем дефолтную конфигурацию nginx
RUN rm /etc/nginx/conf.d/default.conf

# Копируем нашу конфигурацию
COPY nginx.conf /etc/nginx/conf.d/visan-energy.conf

# Копируем статические файлы сайта
COPY index.html        /usr/share/nginx/html/index.html
COPY index-en.html     /usr/share/nginx/html/index-en.html
COPY index-uz.html     /usr/share/nginx/html/index-uz.html
COPY css/              /usr/share/nginx/html/css/
COPY js/               /usr/share/nginx/html/js/
COPY img/              /usr/share/nginx/html/img/

# Открываем порт 80
EXPOSE 80

# nginx запускается в foreground-режиме (требуется для Docker)
CMD ["nginx", "-g", "daemon off;"]
