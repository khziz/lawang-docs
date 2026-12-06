# Utilitas

**Mode:** gateway dan scheduler (G+S) untuk semua method di halaman ini.

| Method | Fungsi |
| --- | --- |
| [`$GT.log`](#gtlog) | Menulis log terstruktur |
| [`$GT.uuid`](#gtuuid) | Membuat UUID v4 |
| [`btoa`](#atob-dan-btoa) | Mengodekan teks ke Base64 |
| [`atob`](#atob-dan-btoa) | Mendekode Base64 ke teks |
| [`console.log`](#consolelog) | Menulis log sederhana |

## `$GT.log`

**Fungsi:** menulis log terstruktur. Log memuat `timestamp` dan `request_id`.

**Sintaks**

```js
$GT.log(value)
```

**Parameter**

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `value` | string, number, boolean, object, array, null, BigInt | **Tepat satu** nilai |

**Hasil:** `true` jika log berhasil ditulis. `false` jika jumlah argumen salah atau penulisan gagal.

**Perlu diperhatikan**

* BigInt dicatat sebagai string.
* Referensi melingkar dicatat sebagai `[Circular]`.
* Kedalaman lebih dari 64 dicatat sebagai `[MaxDepth]`.
* Berbeda dengan `console.log`, `$GT.log` tidak menerima banyak argumen.

**Contoh**

```js
$GT.log('mulai');
$GT.log({step: 'import', count: 10});
$GT.log([1, 2, 3]);
$GT.log('a', 'b');   // false: harus satu argumen
```

## `$GT.uuid`

**Fungsi:** membuat UUID versi 4.

**Sintaks**

```js
$GT.uuid()
```

**Parameter:** tidak ada. Argumen tambahan diabaikan.

**Hasil:** string UUID v4 baru di setiap pemanggilan.

**Contoh**

```js
const event = {id: $GT.uuid(), type: 'created'};
```

## `atob` dan `btoa`

Dua helper global yang dipakai **tanpa** awalan `$GT`.

| | `btoa` | `atob` |
| --- | --- | --- |
| **Fungsi** | Mengodekan string ke Base64 | Mendekode Base64 ke string |
| **Sintaks** | `btoa(value?)` | `atob(value?)` |
| **Input** | Diubah ke string, lalu byte UTF-8 | Base64 standar dengan padding |
| **Hasil** | String Base64 standar dengan padding | String hasil decode |
| **Tanpa argumen** | `""` | `""` |
| **Input tidak valid** | | `""` (tidak melempar error) |

**Perlu diperhatikan**

* `btoa` mengodekan byte UTF-8, tidak dibatasi Latin-1 seperti `btoa` di browser.
* Hasil `atob` adalah string dari byte Go, jadi tidak sama persis dengan *binary string* di browser.

**Contoh**

```js
btoa('Halo');        // "SGFsbw=="
atob('SGFsbw==');    // "Halo"
atob('%%%');         // ""
```

## `console.log`

**Fungsi:** menulis log sederhana.

**Sintaks**

```js
console.log(...values)
```

**Parameter:** nol atau lebih nilai. Tiap nilai diubah ke string, dipisahkan satu spasi.

**Hasil:** `undefined`.

**Ketersediaan**

| Mode | Perilaku |
| --- | --- |
| Scheduler | Tersedia, termasuk di production. Menulis ke output log |
| Gateway | Hanya di **non-production**. Output dapat ikut ditambahkan ke body respons |

**Perlu diperhatikan**

* Object **tidak** diubah ke JSON otomatis. Gunakan `JSON.stringify` bila perlu.
* Untuk log yang tidak mengganggu respons, gunakan `$GT.log`.

**Contoh**

```js
console.log('jumlah', 3, true);          // "jumlah 3 true"
console.log(JSON.stringify({id: 7}));
```
