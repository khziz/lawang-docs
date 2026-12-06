# Aturan dasar

Ada beberapa aturan yang berlaku untuk hampir semua script. Baca sekali di awal agar tidak bingung kemudian.

| # | Aturan | Intinya |
| --- | --- | --- |
| 1 | [Tulis `$GT.nama_method` langsung](#1-tulis-gtnama-secara-langsung) | Jangan pakai `$GT[nama]` atau destructuring |
| 2 | [Method sinkron](#2-method-sinkron-bukan-nodejs-bukan-browser) | Tanpa `await`, tanpa `fetch` |
| 3 | [Name Source (db & file) dan Secret](#3-nama-berasal-dari-layanan-pusat) | Name Source (db & file) dan Secret harus yang sudah terdaftar di console dan core |
| 4 | [Gateway dan scheduler terpisah](#4-gateway-dan-scheduler-terpisah) | Beberapa method hanya untuk satu mode |
| 5 | [Error](#5-error) | Umumnya berupa string |
| 6 | [Timeout](#6-timeout) | Detik, angka positif |
| 7 | [Modul](#7-modul) | `import` statis, `export default` function |
| 8 | [Data request](#8-data-request) | Properti `$GT.payload`, `$GT.queries`, dan lain-lain |

## 1. Tulis `$GT.nama_method` secara langsung

Method dimuat berdasarkan teks `$GT.nama_method` yang tertulis di script (dan di modul yang diimpor).

```js
$GT.query('db_main', 'SELECT 1');   // benar
const nama = 'query';
$GT[nama]('db_main', 'SELECT 1');   // salah: method bisa tidak dimuat
const {query} = $GT;                // salah: method bisa tidak dimuat
```

Pengecualian: `$GT.run` dan `$GT.parallel` dipasang langsung oleh scheduler.

## 2. Method sinkron, bukan Node.js, bukan browser

* Method langsung mengembalikan hasil. **Tidak ada Promise**, jadi jangan pakai `await` atau `.then()`.
* Runtime dibuat baru di setiap eksekusi.
* Tidak tersedia: `fetch`, `setTimeout`, `setInterval`, `require`, `process`, `Buffer`, `window`, `document`.

| Kebutuhan | Gunakan |
| --- | --- |
| Memanggil API (`fetch`) | `$GT.get(url)`, `$GT.post(...)` |
| Base64 | `btoa()`, `atob()` |
| Membaca file | `$GT.load_file(...)` |

## 3. Name Source (db & file) dan Secret harus yang sudah terdaftar di console dan core

`'db_main'`, `'files'`, dan `'app-secret'` adalah **nama** yang harus sudah terdaftar di console dan core. Script tidak pernah menyimpan alamat database atau password.

Jika koneksi gagal atau nama tidak ada, method **umumnya melempar error**. Pengecualiannya `$GT.exists`: method ini mengembalikan `false`, yang bisa berarti "data tidak ada" atau "pemeriksaan gagal".

## 4. Gateway dan scheduler terpisah

| Method | Hanya di |
| --- | --- |
| `response` | Gateway |
| `run`, `parallel`, `sync`, `rfc_sync` | Scheduler |

## 5. Error

Error umumnya dilempar sebagai **string**, bukan object `Error`. Tangkap dengan `try/catch` dan ubah dengan `String(err)`.

```js
try {
  $GT.query('db_main', 'SELECT id FROM items', [], 5);
} catch (err) {
  $GT.log(typeof err === 'object' ? err : String(err));
}
```

`typeof err === 'object'` dipakai karena **error RFC (SAP)** bisa berupa object. Sebagian field bisa tidak ada:

| Field | Kegunaan |
| --- | --- |
| `type`, `category`, `operation` | Jenis dan tahap yang gagal |
| `summary`, `message` | Penjelasan |
| `code`, `key` | Kode dan kunci terkait |
| `suggestion` | Saran perbaikan |
| `abap_class`, `abap_type`, `abap_number` | Detail dari sisi ABAP |
| `retryable` | Apakah layak dicoba ulang |

**Dua jenis gagal pada HTTP:**

| Jenis | Contoh | Perilaku method |
| --- | --- | --- |
| Gagal teknis | Koneksi putus | Melempar error |
| Gagal HTTP | API lain membalas `404` atau `500` | **Tidak** melempar error. Periksa `res.code` sendiri |

## 6. Timeout

* Satuannya **detik**. Gunakan angka **positif**.
* Untuk HTTP, database, dan RFC: nilai `0` atau lebih besar dari `RequestTimeout` otomatis diganti nilai konfigurasi.
* Jangan pakai angka negatif untuk "tanpa batas". Batas dari context induk tetap berlaku, dan sebagian helper hanya memasang timeout jika nilainya positif.
* Method file tidak punya parameter timeout dan selalu memakai `RequestTimeout`.
* Taruh timeout di **argumen terakhir**.

## 7. Modul

* `import` harus statis dan dari lokasi yang diizinkan. **Dynamic import ditolak.** contoh
```js
import from "../path/relative/to/working-directory/file.js"
```
* `export default` harus berupa **function**. Tanpa default export, runtime dapat mengambil respons yang ditangkap oleh `$GT.response`.
* Batas: **1 MiB** per sumber, **8 MiB** total, **128** modul.

```js
export default function () {
  return $GT.response({ok: true});
}
```

## 8. Data request

Properti berikut adalah **data** (tanpa tanda kurung), bukan method. Sebagian besar berupa teks JSON, jadi gunakan `JSON.parse` dahulu.

### Di gateway

| Properti | Isi |
| --- | --- |
| `payload` | Body request (teks) |
| `queries` | Query string. Nilainya **array**, ambil dengan `query.page[0]` |
| `params` | Parameter path, misalnya `/items/{id}` (nilai string) |
| `headers` | Header request. Nilainya **array** |
| `files` | File unggahan (teks JSON). Tiap field berisi `name`, `ext`, `content` (Base64). Default `"{}"` |
| `request_id`, `method`, `uri`, `client_ip` | ID request, metode HTTP, URI, IP pemanggil |
| `client_id`, `client_code`, `client_name` | Data client, ada bila credential punya client |
| `client_group_code`, `client_group_name` | Data grup client, ada bila credential punya grup |

`queries`, `params`, dan `headers` hanya ada bila endpoint dikonfigurasi menerimanya. Periksa dulu sebelum `JSON.parse`:

```js
const payload = $GT.payload ? JSON.parse($GT.payload) : {};
const query = $GT.queries ? JSON.parse($GT.queries) : {};
const page = query.page ? query.page[0] : '1';
const files = JSON.parse($GT.files);
```

### Di scheduler

| Properti | Isi |
| --- | --- |
| `run_id` | ID eksekusi |
| `job_code` | Kode job |
| `job_name` | Nama job |

```js
$GT.log({run: $GT.run_id, job: $GT.job_code});
```
