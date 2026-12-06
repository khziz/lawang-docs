# File, CSV, & Excel

**Mode:** gateway dan scheduler (G+S) untuk semua method di halaman ini.

## 1. Memilih method

| Kebutuhan | Method | Hasil |
| --- | --- | --- |
| Membaca isi file | [`load_file`](#gtload_file) | String |
| Menyimpan file dari Base64 | [`store_file`](#gtstore_file) | `null` |
| Mengetahui ukuran file | [`check_file`](#gtcheck_file) | Number (byte) |
| Membuat direktori | [`mkdir`](#gtmkdir) | `null` |
| Membaca CSV | [`read_csv`](#gtread_csv) | Array 2 dimensi |
| Membaca sheet Excel | [`read_excel`](#gtread_excel) | Array baris |

## 2. Aturan umum

* `source` adalah **nama backend file** yang sudah dikonfigurasi.
* `path` relatif terhadap lokasi backend.
* Tidak ada parameter timeout. Selalu memakai `RequestTimeout`.
* Kesalahan backend, path, atau operasi **melempar error**.

## `$GT.load_file`

**Fungsi:** membaca isi file sebagai string.

```js
$GT.load_file(source, path)
```

**Hasil:** string isi file. **Bukan** Base64. Jika perlu Base64, gunakan `btoa(text)`.

```js
const text = $GT.load_file('files', 'input/data.txt');
const obj = JSON.parse($GT.load_file('files', 'input/data.json'));
```

## `$GT.store_file`

**Fungsi:** menyimpan file dari konten Base64.

```js
$GT.store_file(source, base64Content, path)
```

| Parameter | Keterangan |
| --- | --- |
| `base64Content` | Base64 standar dengan padding |
| `path` | Path tujuan |

**Hasil:** `null` saat sukses.

{% hint style="danger" %}
**Urutan argumen:** backend, **isi Base64**, lalu **path**. Pada backend lokal, file lama di path yang sama **ditimpa** dan direktori induk dibuat otomatis.
{% endhint %}

```js
$GT.store_file('files', btoa('Halo'), 'output/hello.txt');
$GT.store_file('files', btoa(JSON.stringify({id: 7})), 'output/data.json');
```

**Menyimpan file unggahan (gateway):** file unggahan ada di `$GT.files` dan sudah dalam Base64.

```js
const uploaded = JSON.parse($GT.files);
if (uploaded.document) {
  $GT.store_file('files', uploaded.document.content, 'output/document.bin');
}
```

## `$GT.check_file`

**Fungsi:** mengambil **ukuran** file.

```js
$GT.check_file(source, path)
```

**Hasil:** number, ukuran file dalam byte. **Bukan boolean.**

**Perlu diperhatikan**

* File kosong berukuran `0`.
* File yang tidak ada dapat **melempar error** (termasuk di backend lokal), bukan `false`. Gunakan `try/catch`.

```js
const size = $GT.check_file('files', 'input/data.csv');
if (size === 0) { $GT.log('file kosong'); }

let ada = true;
try { $GT.check_file('files', 'input/data.csv'); }
catch (err) { ada = false; }
```

## `$GT.mkdir`

**Fungsi:** membuat direktori.

```js
$GT.mkdir(source, path)
```

**Hasil:** `null` saat sukses. Dukungan pembuatan direktori mengikuti backend.

```js
$GT.mkdir('files', 'output/2026/10');
```

## `$GT.read_csv`

**Fungsi:** membaca CSV menjadi array dua dimensi.

```js
$GT.read_csv(source, path, delimiter?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `delimiter` | string | Default koma. Hanya **karakter pertama** dipakai. String kosong tetap koma |

**Hasil:** `string[][]`. File tanpa record menghasilkan `null`.

**Perlu diperhatikan**

* **Baris header ikut** sebagai baris pertama. Lewati dengan `.slice(1)`.
* Semua nilai tetap **string**. Gunakan `Number(...)` bila perlu.
* Parser memeriksa jumlah field berdasarkan record pertama.
* Lindungi hasil `null` dengan `(rows || [])`.

```js
const rows = $GT.read_csv('files', 'input/comma.csv');
const semi = $GT.read_csv('files', 'input/semicolon.csv', ';');
const tab = $GT.read_csv('files', 'input/tab.tsv', '\t');
const data = (rows || []).slice(1);   // lewati header
```

## `$GT.read_excel`

**Fungsi:** membaca satu sheet Excel.

```js
$GT.read_excel(source, path, sheetIndex?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `sheetIndex` | integer | **Nomor** sheet mulai dari 0. Default 0. **Bukan** nama sheet |

**Hasil:** array baris berisi `string[]`. Baris kosong bisa menjadi `null`.

**Perlu diperhatikan**

* Sel kosong di akhir baris bisa tidak disertakan.
* File atau sheet yang tidak valid melempar error.

```js
const rows = $GT.read_excel('files', 'input/data.xlsx', 0);   // sheet pertama
const second = $GT.read_excel('files', 'input/data.xlsx', 1); // sheet kedua
const values = rows.filter(row => row !== null);
```

## Contoh: impor CSV ke database

```js
const rows = ($GT.read_csv('files', 'input/items.csv') || []).slice(1);
const records = rows.map(r => ({id: Number(r[0]), name: r[1]}));
$GT.upsert('db_main', 'items', ['id'], records, 30);
$GT.log({diimpor: records.length});
```
