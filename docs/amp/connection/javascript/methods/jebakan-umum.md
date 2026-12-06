# Jebakan umum & troubleshooting

Halaman ini punya dua bagian: daftar kesalahan yang sering terjadi, dan panduan mencari penyebab error.

## 1. Kesalahan yang sering terjadi

### Pemanggilan method

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| `await $GT.query(...)` | `$GT.query(...)` | Semua method sinkron |
| `$GT[nama](...)` | `$GT.query(...)` | Method bisa tidak dimuat |
| `fetch(url)` | `$GT.get(url)` | `fetch` tidak ada |
| `$GT.log('a', 'b')` | `$GT.log({a: 'a', b: 'b'})` | `log` hanya menerima satu nilai, jika tidak hasilnya `false` |

### HTTP

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| Mengira 404/500 melempar error | Cek `res.code` | Gagal HTTP tidak melempar |
| `$GT.post(url, 5)` untuk body angka | Beri body sebagai object atau string | Integer di slot body dianggap timeout |
| Timeout di tengah argumen | Taruh di akhir | Slot berikutnya bisa menimpanya |
| `$GT.response` di scheduler | Pakai hanya di gateway | |

### Database

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| `$GT.save(src, tbl, {id: 1})` | `$GT.save(src, tbl, [{id: 1}])` | `save` butuh array |
| `$GT.update(src, tbl, [7], ...)` | `$GT.update(src, tbl, ['id'], ...)` | `identities` adalah nama kolom |
| `$GT.exists(src, tbl, '{"id":7}')` | `$GT.exists(src, tbl, {id: 7})` | Payload harus object |
| Menyambung SQL dengan string | Pakai `?` dan array parameter | Nilai dari input lewat parameter |
| Menganggap `exists` = `false` pasti "tidak ada" | Ingat bisa juga pemeriksaan gagal | |
| Mengharapkan `exec` memberi jumlah baris | Pakai `query` untuk menghitung | `exec` hanya mengembalikan `null` |
| Membaca lebih dari 1.000 baris | Batasi atau bagi query | `query` maksimum 1.000 baris |
| Mengandalkan ID `int64` sangat besar | Waspada presisi | Bisa kehilangan presisi di JavaScript |

### File

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| `store_file(src, path, base64)` | `store_file(src, base64, path)` | Isi dulu, path kemudian |
| `if ($GT.check_file(...))` untuk cek ada | `try/catch` | Hasilnya ukuran, dan file hilang bisa melempar error |
| Mengira `read_csv` mengubah angka | Pakai `Number(...)` | Semua nilai tetap string |
| Mengira `read_csv` membuang header | Pakai `.slice(1)` | Header tetap baris pertama |
| `read_excel(src, path, 'Sheet2')` | `read_excel(src, path, 1)` | Argumen ketiga adalah indeks dari 0 |

### Keamanan

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| `$GT.sha256({id: 7})` | `$GT.sha256(JSON.stringify({id: 7}))` | Object menjadi `"[object Object]"` |
| `$GT.encrypt('kunci-mentah', ...)` | `$GT.encrypt('nama-secret', ...)` | Parameter pertama adalah nama secret |
| `sha256_verify(pesan, signature, key)` | `sha256_verify(signature, pesan, key)` | Signature dulu |
| Kunci PKCS#1 untuk `sha256_signing` | Kunci PKCS#8 | Harus `BEGIN PRIVATE KEY` |
| Mengira `jwtrs256_verify` memeriksa `iss`/`aud` | Periksa sendiri setelah `JSON.parse` | Tidak ada pemeriksaan otomatis |
| `hmac256(..., true, 'x')` | Tepat 3 argumen untuk Base64 | Dengan 4+ argumen hasil kembali hex |

### Masking dan transformasi

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| `mask('123456', '*', 0, 6)` | `mask('123456', '*', 0, 5)` | `end` inklusif, maksimum panjang − 1 |
| Masking teks non-ASCII | Gunakan ASCII | Bekerja per byte |
| `transform({..}, spec)` | `transform(JSON.stringify({..}), spec)` | Argumen pertama harus teks JSON |

### Pesan, SAP, dan scheduler

| Salah | Yang benar | Alasan |
| --- | --- | --- |
| `publish(src, topic, '{"id":7}')` | `publish(src, topic, {id: 7})` | String JSON ditolak |
| `rfc(..., {}, 10)` ditulis `rfc(..., 10)` | Beri `{}` di slot output | Integer di slot output tidak aman |
| `rfc_sync` tanpa `parameters` | Tambah `parameters: {}` | Parser berhenti sebelum `output` |
| Agent di kedua sisi `sync` | Agent di satu sisi | Bukan kontrak relay |
| Mengira `parallel` mengembalikan hasil tiap job | Hanya `null` atau error | Bukan `Promise.all` |
| Mengira `run('x', false)` menyembunyikan semua error | Job tidak ditemukan tetap melempar | `false` hanya untuk error eksekusi |

## 2. Troubleshooting

Cari gejala yang Anda lihat, lalu periksa daftar di bawahnya.

### Method `$GT` tidak ditemukan atau tidak jalan

1. Tulis `$GT.nama_method` langsung, bukan `$GT[nama]` atau destructuring.
2. Periksa ejaan (`load_file`, bukan `loadFile`).
3. Pastikan method ada di mode Anda. `response` hanya gateway. `run`, `parallel`, `sync`, `rfc_sync` hanya scheduler.

### `fetch`, `require`, `Buffer`, atau `setTimeout` tidak terdefinisi

Fungsi ini memang tidak tersedia. Lihat [Aturan dasar](aturan-dasar.md#2-method-sinkron-bukan-nodejs-bukan-browser).

### Endpoint tidak mengembalikan response yang diharapkan

1. Pada script biasa, `$GT.response(...)` harus menjadi **ekspresi terakhir**.
2. Pada modul, gunakan `return` di dalam default export.
3. Di gateway non-production, `console.log` dapat ikut tercetak di body respons. Gunakan `$GT.log`.

### Hasil query kosong `[]`

1. Periksa nilai parameter (tipe angka atau teks).
2. Periksa nama `source` dan nama tabel.

### Error koneksi atau backend tidak ditemukan

1. Nama `source` harus **persis** sama dengan yang ada di connection.
2. Jenis backend harus sesuai: database untuk `query`, file untuk `load_file`, event untuk `publish`, SAP untuk `rfc`.

### Timeout tidak sesuai harapan

* Nilai `0` atau di atas `RequestTimeout` diganti nilai konfigurasi.
* Gunakan angka positif.

### Data HTTP terlihat lama

Request `GET` dapat memakai cache sesuai `BackendCacheLifetime`. Periksa konfigurasi tersebut.

### `decrypt` atau `sha256_verify` melempar error

* `decrypt`: gunakan secret yang sama dengan `encrypt`, dan pastikan teks Base64 tidak rusak.
* `sha256_verify`: periksa format PEM (`BEGIN PUBLIC KEY`, PKIX) dan Base64 signature.

### `mask` melempar error indeks

Nilai `end` terlalu besar. Gunakan paling besar `panjang − 1`.

### `rfc_sync` berhenti tanpa membaca output

Tambahkan `parameters: {}` pada bagian `source`.

### Script gagal di tengah dan penyebabnya tidak jelas

1. Bungkus bagian yang dicurigai dengan `try/catch`.
2. Catat dengan `$GT.log({langkah: '...', error: String(err)})`.
3. Pecah script menjadi langkah kecil dan catat setiap langkah.

## 3. Kejanggalan implementasi yang tercatat

Dokumen ini merekam perilaku source snapshot, termasuk kejanggalan berikut:

| Area | Ringkasan |
| --- | --- |
| `$GT.mask` | `end` >= panjang byte dapat memicu error indeks |
| `$GT.jwtrs256_verify` | Hasil berupa string JSON claims, bukan object |
| `$GT.rfc` | Parser `output` tidak aman bila diisi integer |
| `$GT.rfc_sync` | `parameters` wajib ada, dan `target.agent` tidak dipakai |
