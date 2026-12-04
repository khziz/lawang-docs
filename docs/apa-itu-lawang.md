---
description: Gambaran besar Lawang, AMP, dan DSP, serta hubungan di antara keduanya.
---

# Apa itu Lawang?

**Lawang** adalah rangkaian platform dari Moklaar untuk mengement API dan sinkronisasi data. Lawang terdiri dari dua platform, yang antaranya:

## AMP: API Gateway Management Platform

AMP adalah **api gateway** bagi aplikasi (web atau mobile) yang ingin mengakses banyak layanan backend. Semua request lewat AMP, sehingga security, rate limit, logging, dan konfigurasi bisa diatur di satu tempat.

Beberapa hal yang bisa dilakukan dengan AMP:

* Mendaftarkan layanan backend sebagai **connection** (HTTP, database, JavaScript, dan lainnya).
* Menentukan **endpoint** dan **service** yang dilihat konsumer.
* Mengatur hak akses dengan **consumer**.
* Memasang **filter**, rate limit, CORS, dan WAF.
* Dst..

## DSP: Data Synchronization Platform

DSP menjalankan **job** untuk sinkronisasi data. Job bisa dijalankan secara manual maupun otomatis dan terjadwal

Dengan DSP Anda dapat:

* Sinkronisasi database ke database (**Direct**).
* Menjadwalkan job dengan cron.
* Menyusun alur job dengan script JavaScript.
* Dst..

## Hubungan keduanya

```
              Script JavaScript (method $GT)
               /                         \
        AMP                              DSP 
   Connection JavaScript > endpoint     script pada job
   merespons request HTTP             sinkronisasi (run manual atau terjadwal)
```

|               | AMP                | DSP                                                   |
| ------------- | ------------------ | ----------------------------------------------------- |
| Dipicu oleh   | Request yang masuk | Jadwal atau perintah job                              |
| Mode script   | Gateway            | Scheduler                                             |
| Method khusus | `$GT.response`     | `$GT.run`, `$GT.parallel`, `$GT.sync`, `$GT.rfc_sync` |

Method lain (`query`, `get`, `post`, `encrypt`, dan seterusnya) bisa dipakai di keduanya.

## Selanjutnya

* [AMP: Overview](amp/amp.md)
* [DSP: Overview](dsp/dsp.md)
