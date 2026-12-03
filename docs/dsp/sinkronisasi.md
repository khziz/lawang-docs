---
description: Direct, Upsync, Downsync, serta metode insert dan upsert.
---

# Sinkronisasi data

DSP menyediakan tiga cara sinkronisasi, semuanya lewat fungsi `$GT.sync()`.

| Fitur        | Arah                | Keterangan                                            |
| ------------ | ------------------- | ----------------------------------------------------- |
| **Direct**   | database → database | Antar database langsung yang dihubungkan oleh core server                              |
| **Upsync**   | agent → database    | Core mengirim perintah ke agent untuk menarik data dari core ke agent lalu sinkronisasi ke database target |
| **Downsync** | database → agent    | Core mengirim data ke agent lalu akan disinkronisasikan ke database target                         |

Masing-masing bisa memakai metode **insert** atau **upsert**.

## Insert & upsert

| Metode     | keterangan                                      | perbedaan                                                        |
| ---------- | ------------------------------------------ | ----------------------------------------------------------- |
| **Insert** | Menambah data ke tabel tujuan              | **Tanpa** `identityFields`                                  |
| **Upsert** | Perbarui bila sudah ada, tambah bila belum | **Dengan** `identityFields` (kolom penentu baris yang sama) |

## Struktur dasar `$GT.sync()`

```js
$GT.sync(
  { /* sumber: connection, query, ... */ },
  { /* tujuan: connection, table, ... */ },
  { /* opsi: worker, batchSize */ }
);
```

Opsi:

| Opsi        | Bawaan     | Batas          |
| ----------- | ---------- | -------------- |
| `worker`    | jumlah CPU | 1 sampai 256   |
| `batchSize` | 1000       | 1 sampai 10000 |

## Direct

Sinkronisasi dari database ke database.

**Insert:**

```js
$GT.sync({
  connection: "DB-SOURCE",
  query: "SELECT * FROM table-source"
}, {
  connection: "DB-TARGET",
  table: "table-target"
}, {"worker": 4, "batchSize": 1000});
```

**Upsert:**

```js
$GT.sync({
  connection: "DB-SOURCE",
  query: "SELECT * FROM table-source"
}, {
  connection: "DB-TARGET",
  table: "table-target",
  identityFields: ["field"]
}, {"worker": 4, "batchSize": 1000});
```

## Upsync (agent → database)

Tambahkan `agent` pada **sumber**.

**Insert:**

```js
$GT.sync({
  agent: 'agentName',
  connection: "DB-SOURCE",
  query: "SELECT * FROM table-source"
}, {
  connection: "DB-TARGET",
  table: "table-target"
}, {"worker": 4, "batchSize": 1000});
```

**Upsert:** tambahkan `identityFields: ["field"]` pada tujuan, seperti contoh Direct.

## Downsync (database → agent)

Tambahkan `agent` pada **tujuan**.

**Insert:**

```js
$GT.sync({
  connection: "DB-SOURCE",
  query: "SELECT * FROM table-source"
}, {
  agent: 'agentName',
  connection: "DB-TARGET",
  table: "table-target"
}, {"worker": 4, "batchSize": 1000});
```

**Upsert:** tambahkan `identityFields: ["field"]` pada tujuan.

{% hint style="info" %}
Contoh Downsync pada slide materi menaruh `agent` di sumber, sama seperti Upsync. Di sini kami menaruhnya di **tujuan**, sesuai dokumentasi fungsi `$GT.sync`. Mohon dicek ulang.
{% endhint %}

## Child process

Sebuah job dapat memanggil job lain. Di script, gunakan:

* `$GT.run('kode-job')` untuk menjalankan satu job lain.
* `$GT.parallel(['job-a', 'job-b'])` untuk menjalankan beberapa job lain secara bersamaan.

Lihat [Script job](script-job.md).

<!-- ## Sinkronisasi dari SAP

Untuk menyalin tabel keluaran SAP ke database, gunakan `$GT.rfc_sync`. Lihat [Mengatur job di scheduler](../amp/connection/javascript/buat-endpoint-api/job-scheduler.md#menyinkronkan-tabel-sap-rfc_sync).

**Referensi lengkap:** [Scheduler & sinkronisasi](../amp/connection/javascript/ringkasan-method/scheduler.md)

## Study case

Contoh lengkap setiap arah sinkronisasi ada di [Study Case DSP](study-case/). -->
