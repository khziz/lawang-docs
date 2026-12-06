---
description: Kumpulan method $GT untuk script JavaScript di AMP dan DSP.
---

# Pengenalan Method JavaScript

**Method** di sini adalah fungsi `$GT.nama_method(...)`, misalnya `$GT.query`. Jangan tertukar dengan HTTP method (GET, POST, dan seterusnya).

Method dipakai di dua tempat:

* **AMP**: script endpoint (mode **gateway**).
* **DSP**: script job (mode **scheduler**).



## 1. Daftar method

Kolom **Mode**: **G+S** = gateway dan scheduler, **G** = gateway saja, **S** = scheduler saja.

| Kelompok | Method | Mode | Halaman |
| --- | --- | --- | --- |
| Utilitas | `log`, `uuid`, `atob`, `btoa`, `console.log` | G+S | [Utilitas](utilitas.md) |
| HTTP | `request`, `get`, `post`, `put`, `patch`, `delete` | G+S | [HTTP & response](http.md) |
| Respons | `response` | G | [HTTP & response](http.md) |
| Database | `query`, `exec`, `exists`, `save`, `update`, `upsert` | G+S | [Database](database.md) |
| File | `load_file`, `store_file`, `check_file`, `mkdir`, `read_csv`, `read_excel` | G+S | [File, CSV, & Excel](file.md) |
| Keamanan | `md5`, `sha256`, `hmac256`, `hmac512`, `encrypt`, `decrypt`, `sha256_signing`, `sha256_verify`, `jwtrs256_signing`, `jwtrs256_verify` | G+S | [Keamanan](keamanan.md) |
| Ubah data | `mask_prefix`, `mask_suffix`, `mask`, `xml2json`, `transform` | G+S | [Masking & transformasi](masking-transformasi.md) |
| Pesan & SAP | `publish`, `rfc` | G+S | [Messaging & SAP](messaging-sap.md) |
| Scheduler | `run`, `parallel`, `sync`, `rfc_sync` | S | [Scheduler & sinkronisasi](scheduler.md) |
| Bawaan JavaScript | `parseInt`, `encodeURIComponent`, `Map`, dan lain-lain | G+S | [Bawaan JavaScript](bawaan-js.md) |


## 2. Istilah

| Istilah | Arti |
| --- | --- |
| **Backend / source** | **Nama** layanan tujuan (database, file, SAP, event). Bukan alamat atau password |
| **Job** | Satu pekerjaan di scheduler, dikenali lewat kode job |
| **Agent** | Sisi sumber atau tujuan `sync` yang berada di luar scheduler (untuk up-sync dan down-sync) |
| **Upsert** | Update bila data sudah ada, insert bila belum |
| **Identity** | Kolom yang menentukan "baris yang sama" (misalnya `id`) |
| **RFC** | Cara memanggil fungsi di sistem SAP |

## 3. Info teknis

| | |
| --- | --- |
| Jumlah method `$GT` | 42 |
| Helper global | `atob`, `btoa`, `console.log` |
| Engine | [Sobek](https://github.com/grafana/sobek) `v0.0.0-20261021132036-87a47258b7dc` |
