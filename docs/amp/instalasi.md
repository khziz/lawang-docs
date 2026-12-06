---
description: "Langkah instalasi dan konfigurasi awal Lawang Console, Core Engine, dan database."
---

# Instalasi & Setup awal

## Clone repository

1. Clone repositori GitLab:

    ```bash
    git clone https://git.moklaar.cloud/lawang/distribution.git
    ```


## Pull Docker image

1. Masuk ke folder `console`:

    ```bash
    cd lawang-distribution/console
    ```
2. Login ke [https://git.moklaar.cloud](https://git.moklaar.cloud) untuk mendapatkan akses Docker Lawang. Username dan password dapat diperoleh dari admin atau implementor.
3. Pull image dan jalankan ulang container:

    ```bash
    docker-compose pull && docker-compose stop && docker-compose up -d
    ```

4. Siapkan file `.env`.
5. Jalankan Lawang Console:

    ```bash
    docker compose up
    ```

6. Buka [http://localhost:3737](http://localhost:3737) untuk mengakses UI Lawang Console.

## Konfigurasi Console dan Core Engine

Setelah masuk ke dashboard Lawang, pilih menu **Setting**, lalu pilih sub menu **License**.

![flow](/assets/images/license.png){ .lw-center }

Klik **Create new license**, masukkan nama license, lalu **Submit**. License berhasil dibuat.

![flow](/assets/images/create-license.png){ .lw-center }

- Ambil data license berikut: **nama license**, **used by**, **license key**, dan **expired key**. Serahkan data tersebut ke tim engineer Harmonix untuk dibuatkan `secret_key` Core Engine.
- Setelah mendapatkan `secret_key`, kembali ke VS Code dan masuk ke folder `core`:

    ```bash
    cd lawang-distribution/core
    ```

- Masukkan `secret_key` ke file `.env`.
- Jalankan Core:

    ```bash
    docker compose up
    ```

- Lalu masuk kembali ke console, lalu masuk ke halaman server
- Klik create server

![flow](/assets/images/server.png){ .lw-center }

- Sesuaikan nama server dengan yang ada di `.env` core
- Input host dengan ip yang sesuai
- Lalu klik submit



<!-- ## Membuat instance database Lawang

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
6. Jalankan ulang Console dan Core. -->