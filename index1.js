// Built-in Function
// 1. eval()
let num = "4";

console.log(eval(`${num} + 2`));
console.log(eval("2 + 2"));

// Penjelasan: Menjalankan string sebagai kode JavaScript lalu mengembalikan hasilnya, Jika isinya ekspresi atau pernyataan kode, JavaScript akan mengeksekusinya

// 2. isFinite()
function divide(denominator) {
  if (isFinite(1000 / denominator)) {
    return `Hasil bagi anda adalah ${1000 / denominator}. Itu adalah bilangan finite(terhingga).`;
  } else {
    return `Hasil bagi anda adalah infinity(tidak terhingga).`;
  }
}

console.log(divide(10));
console.log(divide(0));

// Penjelasan: Mengecek apakah suatu nilai adalah angka terbatas (bukan Infinity, -Infinity, atau NaN). Nilai tersebut akan dikonversi ke tipe Number terlebih dahulu sebelum diperiksa.

// 3. isNaN
let num1 = 7;
let num2 = "tujuh";

console.log(isNaN(num1));
console.log(isNaN(num2));

// Penjelasan: Dipakai untuk mengecek apakah suatu nilai berubah menjadi NaN(Not a Number) saat dikonversi ke tipe angka. Hasilnya menjadi true jika nilai berupa NaN, String yang didalamnya bukan angka misalkan "tujuh", dan undefined. Dan false jika bisa dipakai sebagai angka.

// 4. parseFloat()
num = "28.7 derajat celsius";

console.log(parseFloat(num));

// Penjelasan: Digunakan untuk mengubah string menjadi angka desimal dengan membaca karakter dari awal hingga menemukan karakter yang tidak valid.

// 5. parseInt()
num = "28.15 derajat celsius";

console.log(parseInt(num));

// Penjelasan: Mengubah string menjadi bilangan bulat (integer).

// =========================

// Built-in Method
// 1. Math.ceil()
num1 = 7.8;
num2 = 7.2;
let num3 = -10.8;

console.log(Math.ceil(num1));
console.log(Math.ceil(num2));
console.log(Math.ceil(num3));

// Penjelasan: Untuk membulatkan angka ke atas ke bilangan bulat terdekat, misalkan 3.14 menjadi 4, atau -7.8 menjadi -7

// 2. Math.floor()
num1 = 5.5;
num2 = 5.9;
num3 = -10.1;

console.log(Math.floor(num1));
console.log(Math.floor(num2));
console.log(Math.floor(num3));

// Penjelasan: Kebalikan dari Math.ceil(). Untuk membulatkan angka ke bawah ke bilangan bulat terdekat, misalkan 3.9 menjadi 3, atau -7.8 menjadi -8

// 3. Math.round()
num1 = 5.5;
num2 = 5.2;
num3 = -10.4;

console.log(Math.round(num1));
console.log(Math.round(num2));
console.log(Math.round(num3));

// Penjelasan: Membulatkan ke bilangan bulat paling dekat, jika .5, maka dibulatkan keatas. jika tidak, maka kebawah

// 4. Math.min()
console.log(Math.min(5, 3, 11, 18, 19));
console.log(Math.min(5, 3, -11, 18, 19));

// Penjelasan: Mencari angka paling kecil dari sekumpulan angka yang diberi didalam arguemen.

// 5. Math.max()
console.log(Math.max(5, 3, 11, 18, 19));
console.log(Math.max(5, 3, -11, 18, 19));

// Penjelasan: Mencari angka paling besar dari sekumpulan angka yang diberi didalam arguemen.

// 6. charAt()
let fruit = "Apple";

console.log(fruit.charAt(3));
console.log(fruit.charAt(1));

// Penjelasan: Mengambil satu karakter dari sebuah string berdasarkan nomor urutnya (indeks) yang dimulai dari 0.

// 7. at()
fruit = "grape";

console.log(fruit.at(2));
console.log(fruit.at(-2));

// Penjelasan: Mengambil karakter dari string berdasarkan indeks, termasuk indeks negatif untuk menghitung dari belakang.

// 8. str.concat()
fruit = "apple";
flavor = "sweet";

console.log(fruit.concat(" ", flavor));
console.log(fruit.concat(" is ", flavor));

// Penjelasan: Menggabungkan dua atau lebih string menjadi nilai baru tanpa mengubah data aslinya.

// 9. str.indexOf()
fruit = "Pineapple";
flavor = "sweet";
paragraph = "Pineapple is sweet";
indexOfFirst = paragraph.indexOf(flavor);

console.log(
  `Huruf pertama dari rasa ${fruit} berada di index ke ${indexOfFirst}`,
);

// Penjelasan: Mencari posisi indeks pertama dari suatu elemen di dalam string di dalam string. Jika datanya tidak ditemukan, maka method akan mengembalikan -1.

// 10. str.substring
fruit = "Pinappe";
need = fruit.substring(2, 5);

console.log(`My favorite fruit is ${fruit}, my hobby is ${need}`);

// Penjelasan: Mengambil potongan teks dari sebuah string berdasarkan posisi indeks (mulai dari 0), tanpa mengubah string aslinya.

// 11. Array.isArray()
let fruits = ["grape", "apple", "cherry", "coconut"];
fruit = "melon";

console.log(Array.isArray(fruits));
console.log(Array.isArray(fruit));

// Penjelasan: Mengecek apakah suatu nilai merupakan array, dengan mengembalikan true jika ya dan false jika tidak.

// 12. Array.forEach()
fruits = ["grape", "apple", "cherry", "coconut"];

fruits.forEach((fruitName) => {
  console.log(fruitName);
});

// Penjelasan: Menjalankan fungsi satu kali pada setiap elemen di dalam array tanpa perlu menulis loop for manual.

// 13. push()
let colors = ["blue", "black", "green", "red"];

colors.push("grey");
console.log(colors);

colors.push("purple", "yellow");
console.log(colors);

// Penjelasan: Menambah satu atau lebih elemen baru ke bagian paling akhir sebuah array. Method ini langsung mengubah array aslinya dan mengembalikan angka berupa panjang array yang baru.

// 14. reverse()
colors = ["blue", "black", "green", "red"];

colors.reverse();
console.log(colors);

// Penjelasan: Membalikkan urutan elemen di dalam sebuah array secara langsung mengubah array aslinya.

// 15. some()
const nums = [1, 2, 3, 5, 7];

nums.some(function (num) {
  console.log(num % 2 === 0);
});

// Penjelasan: Mengecek apakah ada elemen yang memenuhi kondisi tertentu. Hasilnya true atau false dan tidak mengubah array asli.

// 16. Object.values()
const car = {
  color: "hijau",
  seat: 4,
  plat: "BP 1234 XX",
};

const mobilArray = Object.values(car);

console.log(mobilArray);
console.log(car);

// Penjelasan: Mengubah nilai dari sebuah object menjadi dalam bentuk array tanpa merubah objek itu menjadi array

// 17. Object.assign()
const motor = {
  color: "merah",
  seat: 2,
  plat: "BP 4321 XX",
};

const source = { seat: 4, c: 5 };

console.log(motor);

const newMotor = Object.assign(motor);
console.log(newMotor);

const newMotor2 = Object.assign(motor, source);
console.log(newMotor2);

// Penjelasan: Menyalin properti dari satu atau lebih objek ke objek tujuan (target), lalu mengembalikan objek tujuan tersebut ke object yang baru.

// 18. valueOf()
const browser = new Boolean("Chrome");

console.log(browser.valueOf());

// Penjelasan: Mengembalikan nilai true atau false dari sebuah objek Boolean().

// 19. trim()
const name = "      Wahyu Diko Alfandy  ";
console.log(name);

console.log(name.trim());

// Penjelasan: Menghapus semua spasi di awal dan akhir sebuah string, lalu mengembalikan string baru tanpa mengubah string aslinya.

// 20. replace()
const aboutMe = "Nama saya Diko, saya berasal dari Bintan";

console.log(aboutMe);
console.log(aboutMe.replace("Diko", "Wahyu"));

// Penjelasan: Mencari bagian teks tertentu dalam sebuah string dan menggantinya dengan teks baru.