---
description: >-
  Connection JavaScript di AMP, endpoint tanpa upstream yang logikanya ditulis
  dengan script.
---

# JavaScript


Berbeda dari Connection HTTP dan Database, Connection **JavaScript tidak memerlukan upstream**. Seluruh logika request dan response ditulis dengan **script JavaScript**.

AMP menyediakan kumpulan **method siap pakai** (kotak peralatan `$GT`) untuk mempermudah penulisan script: membaca database, memanggil API lain, mengolah file, enkripsi, dan banyak lagi. Kumpulan ini dibahas di halaman [Method JavaScript](methods/).

## 1. Connection JavaScript

Buat connection bertipe JavaScript. Tidak ada alamat upstream yang perlu diisi. Cukup mendefinisakan nama koneksi saja. semua logic akan diatur di endpoint.

![Tampilan Connection JavaScript](/assets/images/connection-javascript.png){ .lw-center }

## 2. Endpoint JavaScript

![Tampilan Endpoint JavaScript](/assets/images/endpoint-javascript.png){ .lw-center }

### Keterangan

| Field                 | Isi                                                                  |
| --------------------- | -------------------------------------------------------------------- |
| **Connection type**   | Pilih `JavaScript`                                                   |
| **Connection**        | Pilih connection yang sudah dibuat (otomatis difilter ke JavaScript) |
| **API Path**          | Path bebas, misalnya `/get/js`                                       |
| **Access level**      | `public`, `private`, atau `user`                                     |
| **HTTP method**       | `GET`, `POST`, `PUT`, `PATCH`, `DELETE`                              |
| **Skip activity log** | Tidak mencatat log endpoint ini ke Elasticsearch                     |
| **Script**            | Editor tempat Anda menulis script JavaScript                         |

## Contoh script sederhana

```js
const q = $GT.queries ? JSON.parse($GT.queries) : {};
const id = q.id ? Number(q.id[0]) : 7;
let result;
try {
  const rows = $GT.query('db_main',
    'SELECT id, name FROM items WHERE id = ?', [id], 5);
  result = $GT.response({data: rows}, 200, 'application/json');
} catch (err) {
  $GT.log(String(err));
  result = $GT.response({message: 'Operasi gagal'}, 500);
}
result;   // baris terakhir = response endpoint
```

## Selanjutnya: Method JavaScript

Panduan lengkap method `$GT` ada di [Method JavaScript](methods/). Urutan belajarnya:

| Anda ingin...              | Buka                                                     |
| -------------------------- | -------------------------------------------------------- |
| Mengenal script dan `$GT`  | [Mengenal script JavaScript](methods/mengenal-script.md) |
| Mencoba script pertama     | [Script pertama Anda](methods/script-pertama.md)         |
| Memahami aturan dasar      | [Aturan dasar script](methods/aturan-dasar.md)           |
| Mengerjakan tugas tertentu | [Panduan per tugas](methods/)                            |
| Mencari detail satu method | [Ringkasan semua method](ringkasan-method/)              |
| Memecahkan error           | [Troubleshooting](jebakan-umum/pemecahan-masalah.md)     |
| Melihat contoh kasus utuh  | [Study Case AMP](../../study-case/)                      |

{% hint style="info" %}
Method yang sama juga dipakai pada **job di DSP**. Lihat [DSP: Overview](../../../dsp/dsp.md).
{% endhint %}

### Advanced configuration

* request timeout
* rate limit
* request transformer
* log transformer
* request validation
* CORS

{% hint style="warning" %}
Endpoint JavaScript **tidak** memiliki response transformer. Atur response lewat `$GT.response(...)` di dalam script.
{% endhint %}

## 3. Service JavaScript

![Tampilan Service JavaScript](/assets/images/service-javascript.png){ .lw-center }

### Keterangan

| Field               | Isi                          |
| ------------------- | ---------------------------- |
| **Path**            | Bebas                        |
| **Connection type** | `JavaScript`                 |
| **Connection**      | Connection yang sudah dibuat |
| **Endpoint**        | Endpoint yang sudah dibuat   |




