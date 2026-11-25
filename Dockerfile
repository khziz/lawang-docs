FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Dependency dipasang lebih dulu supaya layer ini ke-cache saat hanya konten docs yang berubah.
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Struktur yang dibutuhkan MkDocs + hook.
COPY mkdocs.yml ./
COPY docs ./docs
COPY hooks ./hooks
COPY assets ./assets

EXPOSE 8000

# --watch assets: hook menyuntik CSS/JS dari folder assets/, jadi perlu diawasi juga.
CMD ["mkdocs", "serve", "--dev-addr", "0.0.0.0:8000", "--watch", "assets"]
