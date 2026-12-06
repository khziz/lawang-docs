# Masking & transformasi

**Mode:** gateway dan scheduler (G+S) untuk semua method di halaman ini.

| Method | Fungsi |
| --- | --- |
| [`mask_prefix`](#gtmask_prefix-dan-gtmask_suffix) | Menyamarkan `n` byte di awal |
| [`mask_suffix`](#gtmask_prefix-dan-gtmask_suffix) | Menyamarkan `n` byte di akhir |
| [`mask`](#gtmask) | Menyamarkan rentang byte tertentu |
| [`xml2json`](#gtxml2json) | Mengubah XML menjadi object |
| [`transform`](#gttransform) | Memetakan ulang struktur JSON |

## Aturan umum masking

Berlaku untuk `mask_prefix`, `mask_suffix`, dan `mask`.

* Bekerja per **byte**, bukan karakter Unicode. Gunakan teks ASCII agar karakter UTF-8 tidak terpotong.
* Parameter `mask` tidak boleh kosong (akan melempar error). Hanya **byte pertama** yang dipakai.

## `$GT.mask_prefix` dan `$GT.mask_suffix`

**Fungsi:** `mask_prefix` mengganti `n` byte **awal**. `mask_suffix` mengganti `n` byte **akhir**.

```js
$GT.mask_prefix(value, mask, n)
$GT.mask_suffix(value, mask, n)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `value` | string | Teks yang disamarkan |
| `mask` | string | Tanda pengganti, tidak boleh kosong. Byte pertama dipakai |
| `n` | integer | Jumlah byte |

**Hasil:** string yang sudah disamarkan. Jika `n <= 0` atau `n >=` panjang byte, nilai asli dikembalikan **tanpa masking**.

```js
$GT.mask_prefix('123456', '*', 2);   // **3456
$GT.mask_suffix('123456', '*', 2);   // 1234**
$GT.mask_prefix('123456', '*', 0);   // "123456" (tanpa masking)
$GT.mask_prefix('123456', '*', 6);   // "123456" (tanpa masking)
$GT.mask_prefix('123456', 'XY', 2);  // XX3456 (hanya "X" dipakai)
```

## `$GT.mask`

**Fungsi:** menyamarkan rentang byte dari `start` sampai `end`.

```js
$GT.mask(value, mask, start, end)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `start`, `end` | integer | Indeks byte mulai dari 0. **Kedua batas ikut disamarkan** (inklusif) |

**Aturan batas**

* Indeks negatif dijadikan `0`.
* `start` dan `end` yang terbalik ditukar.
* `start` di luar panjang mengembalikan string asli.

{% hint style="danger" %}
**Kejanggalan implementasi:** `end >=` panjang byte dapat melempar error indeks di luar batas. Batasi `end` paling besar **panjang byte − 1**.
{% endhint %}

```js
$GT.mask('123456', '*', 1, 3);    // 1***56
$GT.mask('123456', '#', 3, 1);    // 1###56 (terbalik, ditukar)
$GT.mask('123456', '*', -2, 1);   // **3456
$GT.mask('123456', '*', 0, 5);    // ******
$GT.mask('123456', '*', 0, 6);    // error: end terlalu besar
```

## `$GT.xml2json`

**Fungsi:** mengubah string XML menjadi nilai JavaScript.

```js
$GT.xml2json(xml)
```

**Hasil:** object, array, atau string sesuai struktur XML. **Bukan** string JSON.

**Perlu diperhatikan**

* Elemen berulang dapat menjadi array.
* Isi campuran dapat memakai kunci `#content`.
* XML tidak valid melempar error.
* Bentuk detail mengikuti decoder `goxml2json`.

```js
const a = $GT.xml2json('<root><id>7</id></root>');
const b = $GT.xml2json('<root><item>A</item><item>B</item></root>');
const text = JSON.stringify(b);   // bila perlu teks JSON
```

## `$GT.transform`

**Fungsi:** memetakan ulang struktur JSON memakai daftar aturan `namaBaru: 'path.lama'`.

```js
$GT.transform(jsonText, spec)
```

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `jsonText` | string | **String JSON**, bukan object langsung. JSON tidak valid melempar error |
| `spec` | `Array<object>` | Tiap object berisi pasangan `namaOutput: 'path.input'` |

**Hasil:** nilai JavaScript hasil transformasi.

**Cara kerja**

1. Setiap object di `spec` adalah **satu tahap**. Tahap berikutnya membaca hasil tahap sebelumnya.
2. Jika input berupa array, aturan diterapkan **per elemen**.
3. Jika path tidak ditemukan, hasilnya teks path itu sendiri **tanpa awalan `!`**. Cara ini dipakai untuk nilai tetap (misalnya `'!new'`).
4. `spec` kosong (`[]`) mempertahankan data apa adanya.

```js
$GT.transform('{"user":{"id":7}}', [{id: 'user.id'}]);         // {id: 7}
$GT.transform('[{"id":1},{"id":2}]', [{code: 'id'}]);          // [{code:1},{code:2}]
$GT.transform('{"id":7}', [{temp: 'id'}, {code: 'temp'}]);     // dua tahap
$GT.transform('{}', [{status: '!new'}]);                       // {status: "new"}
$GT.transform(JSON.stringify({id: 7}), [{code: 'id'}]);        // dari object
```
