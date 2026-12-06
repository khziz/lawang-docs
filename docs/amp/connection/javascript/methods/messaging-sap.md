# Messaging & SAP

**Mode:** gateway dan scheduler (G+S) untuk semua method di halaman ini.

| Method | Fungsi |
| --- | --- |
| [`publish`](#gtpublish) | Mengirim pesan ke backend event-driven |
| [`rfc`](#gtrfc) | Memanggil fungsi RFC SAP |

## `$GT.publish`

**Fungsi:** memberi tahu sistem lain bahwa sesuatu terjadi (misalnya "item dibuat") dengan mengirim pesan ke backend event-driven.

```js
$GT.publish(source, topic, payload)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `source` | string | Nama backend event-driven |
| `topic` | string | Topic tujuan |
| `payload` | object atau array | Harus dapat diserialisasi ke JSON |

**Hasil:** `null` saat sukses. Error backend atau publish melempar error.

**Perlu diperhatikan**

* **String JSON langsung ditolak** dengan pesan `payload must be an object`. Ubah dulu dengan `JSON.parse`.
* Pesan diberi UUID dan memakai context request/job.

```js
$GT.publish('events', 'item.created', {id: 7});
$GT.publish('events', 'items.batch', [{id: 7}, {id: 8}]);

const data = JSON.parse($GT.payload);   // teks → object dulu
$GT.publish('events', 'item.created', data);
```

## `$GT.rfc`

**Fungsi:** memanggil fungsi RFC di SAP.

```js
$GT.rfc(source, functionName, parameters, output?, timeout?)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `source` | string | Nama backend SAP |
| `functionName` | string | Nama fungsi RFC |
| `parameters` | object | Parameter RFC. Boleh `{}` |
| `output` | `{key, fields}` atau string JSON | Filter hasil (lihat di bawah) |
| `timeout` | integer | Detik, mengikuti kebijakan `RequestTimeout` |

### Format `output`

| Field | Keterangan |
| --- | --- |
| `key` | Nama tabel keluaran yang diambil. Jika kosong, seluruh hasil RFC dikembalikan |
| `fields` | `string[]` kolom yang dipilih. Jika `[]`, kolom diambil dari **record pertama** |

### Hasil

| Kondisi | Hasil |
| --- | --- |
| `key` kosong | Object hasil RFC lengkap |
| `key` diisi | Array record terpilih (**maksimum 1.000 baris**) |

### Perlu diperhatikan

* Untuk memasang timeout **tanpa filter**, isi slot `output` dengan `{}`.
* **Jangan** menaruh angka di slot `output`. Parser tetap mencoba JSON-decode `output`, sehingga bisa gagal.
* Error RFC bisa berupa object terstruktur. Lihat [Aturan dasar](aturan-dasar.md#5-error).

### Contoh

```js
$GT.rfc('sap', 'STFC_CONNECTION', {REQUTEXT: 'Halo'});
$GT.rfc('sap', 'STFC_CONNECTION', {REQUTEXT: 'Halo'}, {}, 10);

// Ambil satu tabel dengan kolom tertentu
const items = $GT.rfc('sap', 'Z_READ_ITEMS', {LIMIT: 50},
  {key: 'ITEMS', fields: ['ID', 'NAME']}, 30);

// Filter sebagai string JSON
$GT.rfc('sap', 'Z_READ_ITEMS', {}, '{"key":"ITEMS","fields":["ID"]}', 10);

// Menangani error
try {
  $GT.rfc('sap', 'Z_READ_ITEMS', {}, {key: 'ITEMS', fields: []});
} catch (err) {
  $GT.log(typeof err === 'object' ? err : String(err));
}
```
