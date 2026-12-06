# Script pertama

Halaman ini berisi dua script kecil, dari yang paling sederhana.

## Script 1. Response sederhana (gateway)

```js
$GT.response({pesan: 'Halo dunia'});
```

**Hasil:** Client menerima response JSON `{"pesan":"Halo dunia"}` dengan status `200`.


## Script 2. Membaca input dan database (gateway)

Endpoint dipanggil dengan `?id=7`.

```js
// 1. Ambil query string (nilainya array)
const q = $GT.queries ? JSON.parse($GT.queries) : {};
const id = q.id ? Number(q.id[0]) : 7;

// 2. Siapkan variabel hasil
let result;

// 3. Baca database, tangani kegagalan
try {
  const rows = $GT.query('db_main',
    'SELECT id, name FROM items WHERE id = ?', [id], 5);
  result = $GT.response({data: rows}, 200, 'application/json');
} catch (err) {
  $GT.log(String(err));
  result = $GT.response({message: 'Operasi gagal'}, 500);
}

// 4. Ekspresi terakhir = response endpoint
result;
```

**Penjelasan:**

1. `$GT.queries` berisi teks JSON, jadi di-`JSON.parse` dulu.
2. `$GT.query` menjalankan SQL. Tanda `?` diisi dari array `[id]`. Angka `5` adalah timeout (detik).
3. `try/catch` menangkap error. Error dicatat dengan `$GT.log`, pemanggil hanya melihat pesan umum.
4. `result;` di baris akhir adalah response yang dikirim.
5. Catat selesai.

