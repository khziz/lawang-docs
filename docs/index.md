---
description: >-
  Dokumentasi Lawang, terdiri dari AMP (API Gateway Management Platform) dan DSP
  (Data Synchronization Platform).
---

<div class="lw-hero" markdown>

# Lawang Documentation

**Lawang** terdiri dari dua platform yang saling melengkapi: yaitu **AMP**(Api gateway Management Platform) untuk mengelola API, dan **DSP**(Data synchronization Platform) yang berfungsi untuk sinkronisasi data antar database.

<!-- [Apa itu Lawang?](apa-itu-lawang.md){ .md-button .md-button--primary } -->
[AMP Quick Start](amp/amp.md){ .md-button .md-button--primary }
[DSP Quick Start](dsp/dsp.md){ .md-button }


</div>

## Dua platform dalam satu console

<div class="grid cards" markdown>

-   :material-api:{ .lg .middle } **AMP**

    ---

    *API Gateway Management Platform.* Mengelola API: menerima request, mengamankan, lalu meneruskannya ke layanan backend.

    [:octicons-arrow-right-24: Overview AMP](amp/amp.md)

-   :material-database-sync:{ .lg .middle } **DSP**

    ---

    *Data Synchronization Platform.* Sinkronisasi data antar database dan menjalankan job yang bisa dijadwalkan.

    [:octicons-arrow-right-24: Overview DSP](dsp/dsp.md)

</div>

Keduanya memakai **script JavaScript** yang sama. Di AMP, script ini adalah bagian dari **Connection JavaScript**, dengan kumpulan **method** `$GT` yang tersedia di lawang. Pada DSP, script yang sama bisa dipakai di dalam **job**.


## Get Started

<div class="grid cards" markdown>

-   :material-compass-outline:{ .lg .middle } **Memahami Instalasi AMP**

    ---

    Instalasi console dan core serta penggunaan KMT untuk data migration

    [:octicons-arrow-right-24: Instalasi & Setup Awal](amp/instalasi.md)

-   :material-transit-connection-variant:{ .lg .middle } **Konfigurasi upstream dengan AMP**

    ---

    HTTP, database, gRPC, GraphQL, load balancer, dan connection lainnya.

    [:octicons-arrow-right-24: Connection, Endpoint & Service](amp/connection/README.md)

-   :material-language-javascript:{ .lg .middle } **Menulis script untuk endpoint**

    ---

    Buat endpoint dengan JavaScript dan method `$GT`.

    [:octicons-arrow-right-24: Connection JavaScript](amp/connection/javascript/README.md)

-   :material-magnify:{ .lg .middle } **Kumpulan method-method `$GT` yang tersedia di lawang**

    ---

    Daftar lengkap method per kategori.

    [:octicons-arrow-right-24: Ringkasan semua method](amp/connection/javascript/ringkasan-method/README.md)

-   :material-sync:{ .lg .middle } **Sinkronisasi data**

    ---

    Scheduler job, direct sync, upsync, dan downsync.

    [:octicons-arrow-right-24: Overview DSP](dsp/dsp.md)

-   :material-lightbulb-on-outline:{ .lg .middle } **Melihat contoh kasus nyata**

    ---

    Skenario dari awal sampai akhir.

    [:octicons-arrow-right-24: Study Case AMP](amp/study-case/README.md) · [Study Case DSP](dsp/study-case/README.md)

</div>
