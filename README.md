# JatengPower: Peta Interaktif Pembangkit Listrik Jawa Tengah

**JatengPower** adalah WebGIS interaktif yang memetakan sebaran, jenis, dan kapasitas pembangkit listrik di Provinsi Jawa Tengah—meliputi pembangkit batu bara (PLTU), gas (PLTG/PLTGU), air (PLTA), dan panas bumi (PLTP). Proyek ini dikembangkan sebagai Proyek Akhir praktikum **Pemrograman Geospasial: Web** tahun 2026.

## Identitas
- **Nama:** Aulia' Daffa Azhar
- **NIM:** 25/560411/SV/26436

---

## Komponen Pembangun Produk
Aplikasi ini dibangun menggunakan perpaduan teknologi web dan geospasial berikut:
- **Frontend:** HTML, CSS, JavaScript, Bootstrap, dan Google Fonts API (*Montserrat*)
- **Backend & Basis Data:** PHP & MySQL (database `pembangkit_listrik`, tabel `listrik_jawatengah`)
- **WebGIS & Server Spasial:** Leaflet JS 1.9.4, dan GeoServer(workspace `pgweb_aulia`, layanan WMS layer `JATENG_KABKOTA`)
- **Web Server Lokal:** XAMPP (Apache)

---

## Sumber Data
- **Data Titik Pembangkit Listrik:** Global Power Plant Database oleh World Resources Institute (WRI), dengan cakupan data sekitar tahun 2023. *(Catatan: pembangkit skala kecil, unit baru, atau yang masih dalam tahap konstruksi belum seluruhnya tercantum dalam basis data ini).*
- **Data Batas Wilayah Administrasi:** Layer batas kabupaten/kota Provinsi Jawa Tengah (`JATENG_KABKOTA`) yang disajikan melalui GeoServer WMS.

---

## Dokumentasi Komponen Penting Produk

### 1. Halaman Utama (Beranda)
Menampilkan ringkasan proyek, statistik jumlah dan total kapasitas pembangkit, latar belakang, grafik komposisi jenis pembangkit, serta tombol navigasi utama untuk berpindah dengan cepat.
![Halaman Beranda](img/ss-beranda.png)

### 2. Halaman Peta Interaktif
Menampilkan titik sebaran pembangkit listrik di Jawa Tengah dengan layer batas administrasi kabupaten/kota, informasi pop-up, dan basemap OpenStreetMap.
![Halaman Peta](img/ss-peta.png)

### 3. Halaman Tabel Data
Menyajikan daftar lengkap pembangkit listrik dalam bentuk tabel terstruktur yang dapat dicari.
![Halaman Tabel](img/ss-tabel.png)
