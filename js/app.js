// 1. Senarai menu: setiap item ada nama dan harga
//    (Contoh jawapan: 'Nasi Ayam' dan 'Air Sirap' telah diubah suai
//     daripada menu asal lembaran aktiviti.)
const menu = [
  { nama: 'Nasi Lemak Biasa', harga: 3.00 },
  { nama: 'Nasi Ayam', harga: 5.00 },
  { nama: 'Roti Canai', harga: 1.50 },
  { nama: 'Teh Ais', harga: 2.00 },
  { nama: 'Air Sirap', harga: 1.50 },
];

// 2. Papar tarikh hari ini dalam Bahasa Melayu
const hariIni = new Date().toLocaleDateString('ms-MY', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});
document.querySelector('#tarikh').textContent = hariIni;

// 3. Untuk setiap item menu, cipta satu kad dan masukkan ke dalam senarai
const senarai = document.querySelector('#senarai-menu');
for (const item of menu) {
  const li = document.createElement('li');
  li.className = 'kad-menu';

  const nama = document.createElement('span');
  nama.textContent = item.nama;

  const harga = document.createElement('span');
  harga.className = 'harga';
  harga.textContent = 'RM' + item.harga.toFixed(2);

  li.append(nama, harga);
  senarai.append(li);
}

console.log('App Kantin KVKS sedia. Bilangan menu:', menu.length);
