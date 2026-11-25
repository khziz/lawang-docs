---
description: >-
  Dokumentasi Lawang, terdiri dari AMP (API Gateway Management Platform) dan DSP
  (Data Synchronization Platform).
---

<div class="lw-hero" markdown>

# Lawang Documentation

**Lawang** terdiri dari dua platform yang saling melengkapi: **AMP** untuk mengelola API gateway, dan **DSP** untuk menyinkronkan data antar database.

[Mulai dari AMP](amp/amp.md){ .md-button .md-button--primary }
[Mulai dari DSP](dsp/dsp.md){ .md-button }
[Apa itu Lawang?](apa-itu-lawang.md){ .md-button }

</div>

## Dua platform, satu bahasa script

<div class="grid cards" markdown>

-   :material-api:{ .lg .middle } **AMP**

    ---

    *API Gateway Management Platform.* Mengelola API: menerima request, mengamankan, lalu meneruskannya ke layanan backend.

    [:octicons-arrow-right-24: Overview AMP](amp/amp.md)

-   :material-database-sync:{ .lg .middle } **DSP**

    ---

    *Data Synchronization Platform.* Menyinkronkan data antar database dan menjalankan job terjadwal.

    [:octicons-arrow-right-24: Overview DSP](dsp/dsp.md)

</div>

Keduanya memakai **script JavaScript** yang sama. Di AMP, script ini adalah bagian dari **Connection JavaScript**, dengan kumpulan **method** `$GT` yang siap dipakai. Di DSP, script yang sama dipakai di dalam **job**.

{% hint style="info" %}
Semua nama (connection, job, topic, secret, URL, tabel) dalam contoh hanyalah **ilustrasi**. Sesuaikan dengan konfigurasi Anda.
{% endhint %}

## Pilih jalur Anda

<div class="grid cards" markdown>

-   :material-compass-outline:{ .lg .middle } **Memahami gambaran besar**

    ---

    Kenali Lawang, AMP, dan DSP serta hubungan di antara keduanya.

    [:octicons-arrow-right-24: Apa itu Lawang?](apa-itu-lawang.md)

-   :material-transit-connection-variant:{ .lg .middle } **Menghubungkan upstream atau database**

    ---

    HTTP, database, gRPC, GraphQL, load balancer, dan connection lainnya.

    [:octicons-arrow-right-24: Connection](amp/connection/README.md)

-   :material-language-javascript:{ .lg .middle } **Menulis script untuk endpoint**

    ---

    Buat endpoint dengan JavaScript dan method `$GT`.

    [:octicons-arrow-right-24: Connection JavaScript](amp/connection/javascript/README.md)

-   :material-magnify:{ .lg .middle } **Mencari satu method `$GT`**

    ---

    Daftar lengkap method per kategori.

    [:octicons-arrow-right-24: Ringkasan semua method](amp/connection/javascript/ringkasan-method/README.md)

-   :material-sync:{ .lg .middle } **Menyinkronkan data**

    ---

    Scheduler job, direct sync, upsync, dan downsync.

    [:octicons-arrow-right-24: Overview DSP](dsp/dsp.md)

-   :material-lightbulb-on-outline:{ .lg .middle } **Melihat contoh kasus nyata**

    ---

    Skenario dari awal sampai akhir.

    [:octicons-arrow-right-24: Study Case AMP](amp/study-case/README.md) · [Study Case DSP](dsp/study-case/README.md)

</div>

## Struktur dokumentasi

```
Lawang
├─ AMP
│   ├─ Overview & Architecture
│   ├─ Connection
│   │    ├─ HTTP
│   │    ├─ Database
│   │    ├─ JavaScript
│   │    │    └─ Method JavaScript ($GT)
│   │    ├─ gRPC
│   │    ├─ GraphQL
│   │    ├─ Load Balancer
│   │    ├─ Proxy
│   │    ├─ Asynchronous
│   │    ├─ Event-driven
│   │    └─ SAP RFC
│   ├─ Filter
│   ├─ Consumer
│   ├─ Settings
│   └─ Study Case AMP
└─ DSP
    ├─ Scheduler Job
    ├─ Sinkronisasi (Direct, Upsync, Downsync)
    ├─ Instalasi
    ├─ Membuat Job
    └─ Study Case DSP
```

## Info teknis method JavaScript

|                     |                                                                                |
| ------------------- | ------------------------------------------------------------------------------ |
| Jumlah method `$GT` | 42                                                                             |
| Helper global       | `atob`, `btoa`, `console.log`                                                  |
| Engine JavaScript   | [Sobek](https://github.com/grafana/sobek) `v0.0.0-20261021132036-87a47258b7dc` |
| Snapshot sumber     | `2ecee79c`                                                                     |
