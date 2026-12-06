# Database

**Mode:** gateway dan scheduler (G+S) untuk semua method di halaman ini.

## 1. Memilih method

| Kebutuhan | Method | Hasil |
| --- | --- | --- |
| Mengambil data | [`query`](#gtquery) | Array object (maks 1.000 baris) |
| Menjalankan SQL bebas tanpa hasil | [`exec`](#gtexec) | `null` |
| Mengecek apakah data ada | [`exists`](#gtexists) | `boolean` |
| Menyimpan record ke tabel | [`save`](#gtsave) | `null` |
| Memperbarui **satu** record | [`update`](#gtupdate) | `null` |
| Insert-atau-update banyak record | [`upsert`](#gtupsert) | `null` |

## 2. Aturan umum

* `source` adalah **nama backend database** di yang sudah terdeploy di core.
* Timeout dalam detik. Nilai `0` atau di atas `RequestTimeout` diganti `RequestTimeout`.
* Placeholder SQL mengikuti driver. Contoh `?` perlu disesuaikan untuk PostgreSQL.
* Masukkan nilai dari input pengguna lewat **parameter**, jangan menyambung string SQL.
* Kegagalan koneksi atau operasi umumnya melempar error.
* Method tulis (`exec`, `save`, `update`, `upsert`) hanya mengembalikan `null`. Jumlah baris terpengaruh dan insert ID tidak dikembalikan.

## `$GT.query`

**Fungsi:** menjalankan query yang mengembalikan baris.

```js
$GT.query(source, sql, parameters?, timeout?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `source` | string | Nama backend database |
| `sql` | string | Query SQL |
| `parameters` | array, string JSON array, atau integer | Nilai untuk `?`. Integer di posisi ini dianggap timeout (tanpa parameter) |
| `timeout` | integer | Detik |

**Hasil:** `Array<object>`. Jika kosong hasilnya `[]`. **Maksimum 1.000 baris.** Untuk data lebih banyak, batasi query atau ambil bertahap lewat SQL (cara paging mengikuti database Anda).

**Konversi tipe data**

| Dari database | Menjadi di JavaScript |
| --- | --- |
| `NULL` | `null` |
| byte | string |
| waktu | string RFC3339Nano |
| `int64` | number (nilai di luar rentang integer aman JS dapat **kehilangan presisi**) |

**Contoh**

```js
$GT.query('db_main', 'SELECT id, name FROM items');
$GT.query('db_main', 'SELECT name FROM items WHERE id = ?', [7], 10);
$GT.query('db_main', 'SELECT id FROM items', 5);   // timeout 5 detik, tanpa parameter
```

## `$GT.exec`

**Fungsi:** menjalankan SQL yang tidak mengembalikan baris (INSERT, UPDATE, DELETE, dan sejenisnya).

```js
$GT.exec(source, sql, parameters?, timeout?)
```

Parameter sama dengan `query`. **Hasil:** `null` saat sukses.

```js
$GT.exec('db_main', 'DELETE FROM staging WHERE processed = 1');
$GT.exec('db_main', 'UPDATE items SET name = ? WHERE id = ?', ['Baru', 7], 10);
```

## `$GT.exists`

**Fungsi:** memeriksa apakah ada baris dengan kolom dan nilai tertentu.

```js
$GT.exists(source, table, payload, timeout?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `table` | string | Nama tabel |
| `payload` | object | Pasangan kolom dan nilai pencarian. **Harus object**, bukan string JSON |

**Hasil:** `boolean`.

{% hint style="warning" %}
`false` bisa berarti "data tidak ada" **atau** "pemeriksaan gagal". Jika perbedaannya penting, gunakan `$GT.query`.
{% endhint %}

```js
$GT.exists('db_main', 'items', {id: 7});
$GT.exists('db_main', 'items', {code: 'A', active: true}, 10);
```

## `$GT.save`

**Fungsi:** menyimpan record ke tabel.

```js
$GT.save(source, table, records, timeout?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `records` | `Array<object>` | **Selalu array**, termasuk untuk satu record. Object tunggal tidak diterima |

**Hasil:** `null` saat sukses.

```js
$GT.save('db_main', 'items', [{id: 7, name: 'A'}]);
$GT.save('db_main', 'items', [{id: 8, name: 'B'}, {id: 9, name: 'C'}], 10);
```

## `$GT.update`

**Fungsi:** memperbarui **satu** record.

```js
$GT.update(source, table, identities, payload, timeout?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `identities` | `string[]` | **Nama kolom** penentu baris (misalnya `['id']`), bukan nilainya |
| `payload` | object | Nilai identitas dan field yang diubah. Satu object, bukan array |

**Hasil:** `null` saat sukses.

```js
$GT.update('db_main', 'items', ['id'], {id: 7, name: 'Baru'});
$GT.update('db_main', 'items', ['tenant_id', 'code'],
  {tenant_id: 1, code: 'A', name: 'Baru'}, 10);
```

## `$GT.upsert`

**Fungsi:** menambah record yang belum ada dan memperbarui yang sudah ada, untuk banyak record sekaligus.

```js
$GT.upsert(source, table, identities, records, timeout?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `identities` | `string[]` | Nama kolom identitas. Driver mencari constraint berdasarkan ini |
| `records` | `Array<object>` | Daftar record |

**Hasil:** `null` saat sukses. Bisa tidaknya insert/update mengikuti constraint di database Anda.

```js
$GT.upsert('db_main', 'items', ['id'],
  [{id: 7, name: 'Baru'}, {id: 8, name: 'B'}], 10);
```

## Menangani error

```js
try {
  $GT.save('db_main', 'items', [{id: 7}], 5);
} catch (err) {
  $GT.log(String(err));
}
```
