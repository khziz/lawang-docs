# Bawaan JavaScript

Halaman ini meringkas fungsi dan constructor standar dari engine Sobek. Ini **bukan API khusus Lawang**, jadi hanya diringkas. Metode statis dan prototipe (misalnya `Array.prototype.map` atau `Math.sin`) tidak dibahas satu per satu.

## 1. Fungsi global

### Mengubah teks menjadi angka

| Fungsi | Fungsi | Contoh |
| --- | --- | --- |
| `parseInt(text, radix?)` | Membaca awalan integer. `radix` 2–36. Hasil number atau `NaN`. Selalu tulis radix | `parseInt('10px', 10)` → `10` |
| `parseFloat(text)` | Membaca awalan bilangan desimal. Hasil number atau `NaN` | `parseFloat('2.5kg')` → `2.5` |

### Memeriksa angka

| Fungsi | Fungsi | Contoh |
| --- | --- | --- |
| `isNaN(value)` | Mengubah ke number, lalu memeriksa `NaN`. Beberapa tipe bisa melempar error | `isNaN('abc')` → `true` |
| `isFinite(value)` | Mengubah ke number, lalu memeriksa apakah berhingga | `isFinite(null)` → `true` |

### Encoding URL

| Fungsi | Fungsi | Contoh |
| --- | --- | --- |
| `encodeURIComponent(v)` | Mengodekan **satu komponen**, termasuk delimiter. Pakai untuk nilai query string | `'a&b c'` → `a%26b%20c` |
| `decodeURIComponent(v)` | Kebalikannya. Tanda `+` tidak menjadi spasi | `'a+b'` → `a+b` |
| `encodeURI(uri)` | Mengodekan **URI lengkap**. `:`, `/`, `?`, `&` tetap | `'/a b'` → `/a%20b` |
| `decodeURI(uri)` | Kebalikannya. Escape tidak valid melempar `URIError` | `'/a%20b'` → `/a b` |

```js
const url = 'https://example.com/?q=' + encodeURIComponent('kopi susu');
```

### Lain-lain

| Fungsi | Fungsi | Contoh |
| --- | --- | --- |
| `eval(source)` | Mengevaluasi string JavaScript. Non-string dikembalikan apa adanya. Error sintaks atau runtime melempar error | `eval('1 + 2')` → `3` |
| `escape(value)`, `unescape(value)` | Fungsi **legacy** (`%XX` / `%uXXXX`), bukan encoder URL modern. Hindari untuk kode baru | `escape('a b')` → `a%20b` |

## 2. Constructor dan object

`String`, `Number`, `Boolean`, `Object`, `Array`, `Function`, `Date`, `RegExp`, dan `Error` bisa dipanggil **dengan atau tanpa `new`**. `BigInt` dan `Symbol` **tidak boleh** memakai `new`.

| Kelompok | Isi |
| --- | --- |
| Tipe dasar | `Object`, `Function`, `Array`, `String`, `Number`, `Boolean`, `BigInt`, `Symbol`, `RegExp`, `Date` |
| Koleksi dan lanjutan | `Map`, `Set`, `WeakMap`, `WeakSet`, `Proxy`, `Promise`, `Iterator` |
| Error | `Error`, `TypeError`, `ReferenceError`, `SyntaxError`, `RangeError`, `EvalError`, `URIError`, `AggregateError`, `GoError` |
| Data biner | `ArrayBuffer`, `DataView`, dan typed array (daftar di bawah) |
| Namespace (tidak bisa dipanggil) | `JSON`, `Math`, `Reflect`, `globalThis` |

**Typed array:** `Int8Array`, `Uint8Array`, `Uint8ClampedArray`, `Int16Array`, `Uint16Array`, `Int32Array`, `Uint32Array`, `Float32Array`, `Float64Array`, `BigInt64Array`, `BigUint64Array`.

**Perlu diperhatikan**

* `Promise` tersedia, tetapi **bukan** penyedia event loop.
* `Iterator` adalah constructor abstrak. Gunakan subclass yang menyediakan `next()`, bukan `new Iterator()` langsung.
* `GoError` adalah tambahan dari engine.
* `BigInt64Array` dan `BigUint64Array` membutuhkan nilai bigint: `new BigInt64Array([1n, 2n])`.
* `NaN`, `Infinity`, dan `undefined` adalah nilai global, bukan fungsi.

**Contoh**

```js
new Map([['a', 1]]);
new Set([1, 1, 2]);
new Date('2026-10-23T00:00:00Z');
Number('42');                 // 42
Boolean('false');             // true (teks tidak kosong)
BigInt('9007199254740993');   // bigint, bukan number
JSON.parse('{"id":7}');
```
