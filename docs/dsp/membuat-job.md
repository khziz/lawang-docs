---
description: "Langkah membuat server, schedule, dan job di Console."
---

# Membuat schedule dan job

Sebuah job butuh dua hal lebih dulu: **server** (tempat job berjalan) dan **schedule** (jadwalnya).


## Langkah 1: Buat schedule

![Tampilan Buat Schedule](/assets/images/buat-schedule.png){ .lw-center }

1. Isi **name** dan **description**.
2. Atur **cron schedule**. Anda bisa memilih opsi yang tersedia atau menulis **custom**.
3. Anda bisa **menguji sintaks** dulu, atau langsung **Submit**.

## Langkah 2: Buat job

![Tampilan Buat Job](/assets/images/buat-job.png){ .lw-center }

1. Isi **name**.
2. Atur **timeout** (opsional).
3. Pilih **schedule** yang sudah dibuat.
4. Pilih **server** yang sudah dibuat.
5. Tulis **script**, yaitu aksi yang ingin dilakukan.
6. Klik **Submit**.

## Setelah itu

Job berjalan pada jadwalnya. Anda juga bisa memicunya **manual**, atau memanggilnya dari job lain dengan `$GT.run`.

Contoh script untuk langkah 5 ada di [Script job](script-job.md). Kasus lengkap ada di [Study Case DSP](study-case/README.md).
