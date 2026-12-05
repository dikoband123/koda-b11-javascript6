# Fungsi Built-in Function dan Built-in Method

## Built-in Function

1. eval(): Menjalankan string sebagai kode JavaScript lalu mengembalikan hasilnya, Jika isinya ekspresi atau pernyataan kode, JavaScript akan mengeksekusinya

2. isFinite(): Mengecek apakah suatu nilai adalah angka terbatas (bukan Infinity, -Infinity, atau NaN). Nilai tersebut akan dikonversi ke tipe Number terlebih dahulu sebelum diperiksa.

3. isNaN(): Dipakai untuk mengecek apakah suatu nilai berubah menjadi NaN(Not a Number) saat dikonversi ke tipe angka. Hasilnya menjadi true jika nilai berupa NaN, String yang didalamnya bukan angka misalkan "tujuh", dan undefined. Dan false jika bisa dipakai sebagai angka.

4. parseFloat(): Digunakan untuk mengubah string menjadi angka desimal dengan membaca karakter dari awal hingga menemukan karakter yang tidak valid.

5. parseInt(): Mengubah string menjadi bilangan bulat (integer).

## Built-in Method

1. Math.ceil(): Membulatkan angka ke atas ke bilangan bulat terdekat, misalkan 3.14 menjadi 4, atau -7.8 menjadi -7.

2. Math.floor(): Kebalikan dari Math.ceil(). Untuk membulatkan angka ke bawah ke bilangan bulat terdekat, misalkan 3.9 menjadi 3, atau -7.8 menjadi -8

3. Math.round(): Membulatkan ke bilangan bulat paling dekat, jika .5, maka dibulatkan keatas. jika tidak, maka kebawah

4. Math.min(): Mencari angka paling kecil dari sekumpulan angka yang diberi didalam arguemen.

5. Math.max(): Mencari angka paling besar dari sekumpulan angka yang diberi didalam arguemen.

6. charAt(): Mengambil satu karakter dari sebuah string berdasarkan nomor urutnya (indeks) yang dimulai dari 0.

7. at(): Mengambil karakter dari string berdasarkan indeks, termasuk indeks negatif untuk menghitung dari belakang.

8. concat(): Menggabungkan dua atau lebih string menjadi nilai baru tanpa mengubah data aslinya.

9. indexOf: Mencari posisi indeks pertama dari suatu elemen di dalam string atau Array. Jika datanya tidak ditemukan, maka method akan mengembalikan -1.

10. substring(): Mengambil potongan teks dari sebuah string berdasarkan posisi indeks (mulai dari 0), tanpa mengubah string aslinya.

11. Array.isArray(): Mengecek apakah suatu nilai merupakan array, dengan mengembalikan true jika ya dan false jika tidak.

12. forEach(): Menjalankan fungsi satu kali pada setiap elemen di dalam array tanpa perlu menulis loop for manual.

13. push(): Menambah satu atau lebih elemen baru ke bagian paling akhir sebuah array. Method ini langsung mengubah array aslinya dan mengembalikan angka berupa panjang array yang baru.

14. reverse(): Membalikkan urutan elemen di dalam sebuah array secara langsung mengubah array aslinya.

15. some(): Mengecek apakah ada elemen yang memenuhi kondisi tertentu. Hasilnya true atau false dan tidak mengubah array asli.

16. Object.values(): Mengubah nilai dari sebuah object menjadi dalam bentuk array tanpa merubah objek itu menjadi array

17. Object.assign(): Menyalin properti dari satu atau lebih objek ke objek tujuan (target), lalu mengembalikan objek tujuan tersebut ke object yang baru.

18. valueOf(): Mengembalikan nilai true atau false dari sebuah objek Boolean().

19. trim(): Menghapus semua spasi di awal dan akhir sebuah string, lalu mengembalikan string baru tanpa mengubah string aslinya.

20. replace(): Mencari bagian teks tertentu dalam sebuah string dan menggantinya dengan teks baru.
