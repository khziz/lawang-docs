---
description: "Langkah instalasi dan konfigurasi awal Lawang Console, Core Engine, dan database."
---

# Instalasi & Setup awal

## Instalasi Lawang

1. Clone repositori GitLab:

    ```bash
    git clone https://git.moklaar.cloud/lawang/distribution.git
    ```

2. Masuk ke folder `console`:

    ```bash
    cd lawang-distribution/console
    ```

## Pull Docker image

1. Login ke [https://git.moklaar.cloud](https://git.moklaar.cloud) untuk mendapatkan akses Docker Lawang. Username dan password dapat diperoleh dari admin atau implementor.
2. Pull image dan jalankan ulang container:

    ```bash
    docker-compose pull && docker-compose stop && docker-compose up -d
    ```

3. Siapkan file `.env` sesuai kebutuhan lingkungan kamu.
4. Jalankan Lawang Console:

    ```bash
    docker compose up
    ```

5. Buka [http://localhost:3737](http://localhost:3737) untuk mengakses UI Lawang Console.

## Konfigurasi Console dan Core Engine

1. Setelah masuk ke dashboard Lawang, pilih menu **Setting**, lalu sub menu **License**.
2. Klik **Create new license**, masukkan nama license, lalu **Submit**. License berhasil dibuat.
3. Ambil data license berikut: **nama license**, **used by**, **license key**, dan **expired key**. Serahkan data tersebut ke tim engineer Harmonix untuk dibuatkan `secret_key` Core Engine.
4. Setelah mendapatkan `secret_key`, kembali ke VS Code dan masuk ke folder `core`:

    ```bash
    cd lawang-distribution/core
    ```

5. Masukkan `secret_key` ke file `.env`.
6. Jalankan Core:

    ```bash
    docker compose up
    ```

## Membuat instance database Lawang

1. Buka pgAdmin, lalu buat database baru.
2. Install KMT (Kejawen Migration Tools)

    ```bash
    go install github.com/ad3n/kmt/v2@latest
    ```

3. Masuk ke folder `lawang-console`, lalu edit file `Kmtfile.yml`. Sesuaikan `host`, `port`, `user`, `password`, dan `db name` dengan kredensial database yang sudah dibuat.
4. Jalankan perintah berikut:

    ```bash
    kmt create <schema> <name> && kmt up <connection> <schema>
    ```

5. Sesuaikan data database pada file `.env` Console.
6. Jalankan ulang Console dan Core.