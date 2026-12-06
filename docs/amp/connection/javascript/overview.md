---
description: >-
  Connection JavaScript di AMP: endpoint tanpa upstream, logikanya ditulis
  dengan script.
---

# Connection JavaScript

Connection JavaScript dipakai untuk membuat endpoint tanpa **upstream**. Seluruh logika request dan response ditulis sendiri dalam bentuk **script**.

Di dalam script, kita bisa memakai [method `$GT`](methods/README.md) untuk membaca database, memanggil API lain, mengolah file, mengenkripsi data, dan lain-lain.

## Langkah membuat endpoint JavaScript

### Langkah 1. Buat connection

Buat connection bertipe **JavaScript**. Cukup isi nama connection. Tidak ada alamat upstream.

![Tampilan Connection JavaScript](/assets/images/connection-javascript.png){ .lw-center }

### Langkah 2. Buat endpoint

![Tampilan Endpoint JavaScript](/assets/images/endpoint-javascript.png){ .lw-center }

| Field | Isi |
| --- | --- |
| **Connection type** | `JavaScript` |
| **Connection** | Connection dari langkah 1 (otomatis difilter ke JavaScript) |
| **API Path** | Bebas, misalnya `/get/js` |
| **Access level** | `public`, `private`, atau `user` |
| **HTTP method** | `GET`, `POST`, `PUT`, `PATCH`, atau `DELETE` |
| **Skip activity log** | Jika dicentang, log endpoint ini tidak dicatat ke Elasticsearch |
| **Script** | Editor tempat Anda menulis script |

**Contoh script:**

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

**Advanced configuration** yang tersedia: request timeout, rate limit, request transformer, log transformer, request validation, dan CORS.

{% hint style="warning" %}
Endpoint JavaScript **tidak punya response transformer**. Atur response lewat `$GT.response(...)` di dalam script.
{% endhint %}

### Langkah 3. Buat service

![Tampilan Service JavaScript](/assets/images/service-javascript.png){ .lw-center }

| Field | Isi |
| --- | --- |
| **Path** | Bebas |
| **Connection type** | `JavaScript` |
| **Connection** | Connection dari langkah 1 |
| **Endpoint** | Endpoint dari langkah 2 |

## Topik selanjutnya

| Anda ingin... | Buka |
| --- | --- |
| Melihat semua method | [Method JavaScript](methods/README.md) |
| Memahami aturan yang berlaku di semua script | [Aturan dasar](methods/aturan-dasar.md) |
| Mencoba script sederhana | [Script pertama](methods/script-pertama.md) |
| Memecahkan error | [Jebakan umum & troubleshooting](methods/jebakan-umum.md) |
| Melihat kasus utuh | [Study Case AMP](../../study-case/README.md) |

{% hint style="info" %}
Method yang sama juga dipakai pada **job di DSP**. Lihat [DSP](../../../dsp/dsp.md).
{% endhint %}
