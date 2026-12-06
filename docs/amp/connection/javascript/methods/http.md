# HTTP & response

| Method | Fungsi | Mode |
| --- | --- | --- |
| [`request`, `get`, `post`, `put`, `patch`, `delete`](#method-http) | Memanggil API lain | G+S |
| [`response`](#gtresponse) | Menentukan respons endpoint | G |

## Method HTTP

### Sintaks

```js
$GT.request(method, url, body?, headers?, timeout?)
$GT.get(url, headers?, timeout?)
$GT.delete(url, headers?, timeout?)
$GT.post(url, body?, headers?, timeout?)
$GT.put(url, body?, headers?, timeout?)
$GT.patch(url, body?, headers?, timeout?)
```

`get` dan `delete` tidak punya parameter `body`.

### Parameter

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `method` | string | Hanya untuk `request`. Otomatis diubah ke huruf besar |
| `url` | string | URL lengkap |
| `body` | object, array, atau string | Object/array dikirim sebagai JSON. String dikirim apa adanya |
| `headers` | object atau string JSON | Nilai tiap header berupa string |
| `timeout` | integer | Detik |

**Body teks mentah:** gunakan string biasa atau `{_raw_: '...'}`. Isi `_raw_` yang kosong tidak diekstrak.

### Hasil

```js
{ code: 200, headers: {'Content-Type': ['application/json']}, body: '...' }
```

| Field | Tipe | Keterangan |
| --- | --- | --- |
| `code` | number | Status HTTP |
| `headers` | object | Nilai tiap header berupa **array string** |
| `body` | string | Bisa tidak ada |

### Aturan penting

1. **Status gagal tidak melempar error.** Respons `404` atau `500` tetap dikembalikan. Periksa `res.code` sendiri.
2. **Error transport melempar error.** Misalnya koneksi gagal.
3. **Timeout dalam detik.** Nilai `0` atau di atas `RequestTimeout` diganti nilai konfigurasi.
4. **`GET` dapat di-cache** sesuai `BackendCacheLifetime`.
5. **Integer di slot `body` atau `headers` dianggap timeout.** Contoh: `$GT.post(url, 5)` berarti POST tanpa body dengan timeout 5 detik. Slot berikutnya dapat menimpa nilai itu, jadi **taruh timeout di slot terakhir**.

### Contoh

```js
// GET dengan header dan timeout
const res = $GT.get('https://api.example.com/items/7',
  {Accept: 'application/json'}, 10);
if (res.code === 200 && res.body) {
  const data = JSON.parse(res.body);
}

// POST JSON
$GT.post('https://api.example.com/items', {name: 'A'},
  {'Content-Type': 'application/json'}, 10);

// POST teks mentah (form)
$GT.post('https://api.example.com/raw', {_raw_: 'a=1&b=2'},
  {'Content-Type': 'application/x-www-form-urlencoded'}, 5);

// Method bebas
$GT.request('PUT', 'https://api.example.com/raw',
  {_raw_: '<item>A</item>'}, {'Content-Type': 'application/xml'}, 5);
```

## `$GT.response`

**Fungsi:** menentukan respons endpoint. **Mode:** gateway saja.

**Sintaks**

```js
$GT.response(body, code?, contentTypeOrHeaders?, headers?)
```

**Parameter**

| Parameter | Tipe | Keterangan |
| --- | --- | --- |
| `body` | any | Object/array menjadi JSON. Nilai lain menjadi teks |
| `code` | number | Status HTTP. Default `200` |
| argumen ke-3 | string **atau** object | String = content type. Object = header |
| argumen ke-4 | object | Header. Hanya dipakai bila argumen ke-3 bukan object |

**Hasil:** object internal `{body, code, contentType?, headers?}`.

**Perlu diperhatikan**

* Pada **script biasa**, jadikan `$GT.response(...)` sebagai **ekspresi terakhir**.
* Pada **modul**, gunakan `return` di default export.
* Jika argumen ke-3 berupa object, argumen ke-4 diabaikan.
* Header respons harus memetakan nama ke string.

**Contoh**

```js
$GT.response({ok: true});                                    // 200 + JSON
$GT.response({id: 7}, 201);                                  // 201 Created
$GT.response('Halo', 200, 'text/plain');                     // teks biasa
$GT.response({ok: true}, 200, {'X-Trace': 'demo'});          // dengan header
$GT.response({ok: true}, 200, 'application/json',
  {'X-Trace': 'demo', 'Cache-Control': 'no-store'});         // content type + header
$GT.response('', 204);                                       // tanpa isi
```

## Pola endpoint

**Script biasa:** tidak bisa `return` lebih awal, jadi gunakan `if/else` dan isi variabel hasil.

```js
const payload = $GT.payload ? JSON.parse($GT.payload) : {};
let result;
if (!payload.name) {
  result = $GT.response({message: 'name wajib diisi'}, 400);
} else {
  $GT.save('db_main', 'items', [{id: $GT.uuid(), name: payload.name}]);
  result = $GT.response({ok: true}, 201);
}
result;
```

**Modul:** bisa `return` kapan saja.

```js
export default function () {
  const payload = $GT.payload ? JSON.parse($GT.payload) : {};
  if (!payload.name) {
    return $GT.response({message: 'name wajib diisi'}, 400);
  }
  $GT.save('db_main', 'items', [{id: $GT.uuid(), name: payload.name}]);
  return $GT.response({ok: true}, 201);
}
```

**Tips:** jangan kirim pesan error teknis mentah ke pemanggil. Catat dengan `$GT.log`, lalu balas pesan umum.
