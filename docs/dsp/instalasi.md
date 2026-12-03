---
description: "Instalasi & Setup awal DSP."
---

# System requirements, prasyarat, dan setup awal DSP.

## System requirements

| Komponen | Minimum | Recommended |
|---|---|---|
| Sistem operasi | Ubuntu 18.04 / Windows 10 | Ubuntu 20.04 / Windows 11 |
| RAM | 2 GB | 4 GB atau lebih |
| CPU | Dual Core 1,6 GHz | Dual Core 2,4 GHz atau lebih |
| Disk | 512 (HDD) / 128 (SSD) | 256 (SSD) atau lebih |
| Browser | Versi 20 ke atas | Chrome / Firefox terbaru |

## Prasyarat

Harus sudah terinstall lawang console. Untuk petunjuk instalasi bisa dilihat pada link berikut [Instalasi dan setup lawang](/amp/instalasi/) 


## Setup awal

### Clone Repository

1. Clone repositori GitLab:

    ```bash
    git clone https://git.moklaar.cloud/lawang/distribution.git
    ```


### Instalasi core dsp

1. Login ke [https://git.moklaar.cloud](https://git.moklaar.cloud) untuk mendapatkan akses Docker Lawang. Username dan password dapat diperoleh dari admin atau implementor.
2. Masuk ke folder `core`
3. Siapkan file `.env`.
4. Pull image dan jalankan container:

    ```bash
    docker-compose pull && docker-compose stop && docker-compose up -d
    ```


### Instalasi agent

1. Masuk ke folder `agent`
2. Siapkan file `.env`.
3. Pull image dan jalankan ulang container:

    ```bash
    docker-compose pull && docker-compose stop && docker-compose up -d
    ```


### Konfigurasi core dsp dengan lawang console

1. Buka lawang console
2. Masuk ke halaman server (Sub menu dari menu setting)
3. Klik create new
![Server DSP](/assets/images/server-dsp.png){ .lw-center }
4. Input Name dan Host
5. Klik toggle Set as Scheduler
6. Klik submit

### Konfigurasi agent dengan lawang console

1. Buka lawang console
2. Masuk ke halaman agent (Sub menu dari menu scheduler)
3. Klik create new
![Agent DSP](/assets/images/agent.png){ .lw-center }
4. Input nama agent (Sesuaikan dengan yang di file .env)
5. Pilih server, sesuaikan dengan yang sudah dibuat sebelumnya
6. Klik submit