// Pemalar: simbol mata wang yang dipaparkan pada setiap harga
const MATA_WANG = 'RM';

// 1. Senarai menu: setiap item ada nama dan harga
//    (Contoh jawapan: 'Nasi Ayam' dan 'Air Sirap' telah diubah suai
//     daripada menu asal lembaran aktiviti.)
const senaraiMenu = [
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
for (const item of senaraiMenu) {
  const li = document.createElement('li');
  li.className = 'kad-menu';

  const nama = document.createElement('span');
  nama.textContent = item.nama;

  const harga = document.createElement('span');
  harga.className = 'harga';
  harga.textContent = MATA_WANG + item.harga.toFixed(2);

  li.append(nama, harga);
  senarai.append(li);
}

console.log('App Kantin KVKS sedia. Bilangan menu:', senaraiMenu.length);

// 4. Daftar service worker (sw.js) supaya app boleh dibuka tanpa internet
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('./sw.js')
    .then(() => console.log('Service worker berdaftar'))
    .catch((ralat) => console.error('Gagal daftar service worker:', ralat));
}
