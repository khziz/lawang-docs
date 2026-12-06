# Scheduler & sinkronisasi

**Mode:** scheduler saja (S). Method di halaman ini dipakai pada **script job di DSP** dan tidak tersedia di gateway. Cara membuat server scheduler, jadwal, dan job ada di [DSP](../../../../dsp/dsp.md).

## 1. Memilih method

| Kebutuhan | Method |
| --- | --- |
| Menjalankan **satu** job lalu menunggu | [`run`](#gtrun) |
| Menjalankan **beberapa** job bersamaan lalu menunggu semuanya | [`parallel`](#gtparallel) |
| Menyalin data database ke database lain | [`sync`](#gtsync) |
| Menyalin tabel SAP ke database | [`rfc_sync`](#gtrfc_sync) |

## `$GT.run`

**Fungsi:** menjalankan satu job child dan **menunggu sampai selesai**.

```js
$GT.run(jobCode, exception?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `jobCode` | string | Kode job |
| `exception` | boolean | Default `true` |

**Hasil**

| Kondisi | Hasil |
| --- | --- |
| Sukses | `null` |
| Gagal, `exception=true` | Melempar error |
| Gagal, `exception=false` | String error |

**Perlu diperhatikan**

* `exception=false` hanya menekan error **eksekusi** job. Error awal seperti job tidak ditemukan atau argumen kurang tetap melempar error.
* Kedalaman nested maksimum **8**.
* Job child mengikuti context dan batas kapasitas scheduler.

```js
$GT.run('import-items');                       // gagal = melempar error
const error = $GT.run('import-items', false);  // gagal = mengembalikan string error
if (error !== null) { $GT.log(error); }
```

## `$GT.parallel`

**Fungsi:** menjalankan beberapa job child **bersamaan**, lalu menunggu semuanya selesai.

```js
$GT.parallel(jobCodes, exception?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `jobCodes` | `string[]` | Daftar kode job |
| `exception` | boolean | Default `true` |

**Hasil:** `null` bila sukses. String error bila `exception=false` dan gagal. Hasil tiap job **tidak** dikembalikan (ini bukan `Promise.all`).

**Perlu diperhatikan**

* Semua kode job divalidasi **sebelum** dijalankan.
* Jumlah job tidak boleh melebihi `maxConcurrentNestedJobs` di konfigurasi.
* Error pada satu job membatalkan seluruh kelompok.
* `$GT.parallel([])` mengembalikan `null` dan tidak menjalankan apa pun.

```js
$GT.parallel(['import-a', 'import-b']);
const error = $GT.parallel(['import-a', 'import-b'], false);
if (error !== null) { $GT.log(error); }
```

## Menyusun alur job

Jalankan langkah paralel dulu, lalu langkah yang bergantung padanya:

```js
$GT.log({run: $GT.run_id, step: 'start'});
$GT.parallel(['import-a', 'import-b']);
const error = $GT.run('build-summary', false);
if (error !== null) { throw error; }
$GT.log({run: $GT.run_id, step: 'done'});
```

## `$GT.sync`

**Fungsi:** menyalin hasil query dari database sumber ke tabel di database tujuan.

```js
$GT.sync(source, target, options?)
```

### `source`

| Field | Wajib | Keterangan |
| --- | --- | --- |
| `connection` | Ya | Nama connection |
| `query` | Ya | Query sumber |
| `parameters` | Tidak | `any[]`, parameter query |
| `agent` | Tidak | Nama agent (untuk up-sync) |

### `target`

| Field | Wajib | Keterangan |
| --- | --- | --- |
| `connection` | Ya | Nama connection |
| `table` | Ya | Tabel tujuan |
| `identityFields` | Tidak | `string[]`, kolom identitas untuk upsert |
| `agent` | Tidak | Nama agent (untuk down-sync) |

### `options`

| Field | Default | Batas |
| --- | --- | --- |
| `batchSize` | 1000 | 1 sampai 10000 |
| `worker` | Jumlah CPU runtime | 1 sampai 256 |

**Hasil:** `null` setelah sinkronisasi selesai. Jika gagal, melempar error.

### Tiga arah sinkronisasi

| Arah | Cara menulis |
| --- | --- |
| Scheduler ke scheduler | Tanpa `agent` |
| Agent ke scheduler (**up-sync**) | Isi `source.agent` |
| Scheduler ke agent (**down-sync**) | Isi `target.agent` |

{% hint style="warning" %}
Gunakan `agent` di **satu sisi saja**. Agent di kedua sisi bukan kontrak relay. `identityFields` menentukan identitas untuk upsert, sedangkan validasi dan nama constraint mengikuti database.
{% endhint %}

### Contoh

```js
// Scheduler ke scheduler
$GT.sync({connection: 'db_a', query: 'SELECT id, name FROM items'},
         {connection: 'db_b', table: 'items', identityFields: ['id']});

// Dengan parameter query dan opsi
$GT.sync({connection: 'db_a',
          query: 'SELECT id, name FROM items WHERE id > ?', parameters: [10]},
         {connection: 'db_b', table: 'items', identityFields: ['id']},
         {batchSize: 500, worker: 4});

// Up-sync (agent ke scheduler)
$GT.sync({agent: 'branch', connection: 'local_db',
          query: 'SELECT id FROM items'},
         {connection: 'db_b', table: 'items', identityFields: ['id']},
         {worker: 2});

// Down-sync (scheduler ke agent)
$GT.sync({connection: 'db_a', query: 'SELECT id FROM items'},
         {agent: 'branch', connection: 'local_db', table: 'items',
          identityFields: ['id']}, {batchSize: 100});
```

## `$GT.rfc_sync`

**Fungsi:** membaca tabel keluaran SAP lalu menyinkronkannya ke database scheduler.

```js
$GT.rfc_sync(source, target, options?)
```

### `source`

| Field | Keterangan |
| --- | --- |
| `connection` | Nama connection SAP |
| `function` | Nama fungsi RFC |
| `parameters` | Object parameter. **Selalu isi**, pakai `{}` jika kosong |
| `output` | `{key, fields}`. `key` **wajib**. `fields: []` memilih kolom dari hasil |

**`target`:** `{connection, table, identityFields?}`. **`options`:** `{batchSize?, worker?}`, default dan batas sama seperti `sync`.

**Hasil:** `null` setelah sinkronisasi selesai.

{% hint style="danger" %}
* Jika `parameters` dihilangkan, parser source berhenti sebelum membaca `output`. **Selalu berikan** `parameters: {}` bila kosong.
* `target.agent` **tidak dipakai** untuk routing oleh `rfc_sync`.
{% endhint %}

### Contoh

```js
$GT.rfc_sync({connection: 'sap', function: 'Z_READ_ITEMS',
              parameters: {}, output: {key: 'ITEMS', fields: []}},
             {connection: 'db_b', table: 'items', identityFields: ['ID']});

$GT.rfc_sync({connection: 'sap', function: 'Z_READ_ITEMS',
              parameters: {ACTIVE: 'X'},
              output: {key: 'ITEMS', fields: ['ID', 'NAME']}},
             {connection: 'db_b', table: 'items', identityFields: ['ID']},
             {batchSize: 500, worker: 4});
```
