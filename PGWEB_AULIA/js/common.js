const API_URL = "api/pembangkit.php";
const WARNA = {
  pltu:"#111111", coal:"#111111",             // hitam
  pltgu:"#e100ff", gas:"#e100ff",             // magenta
  plta:"#5e35b1", hydro:"#5e35b1",            // ungu
  pltp:"#00b8d4", geothermal:"#00b8d4",       // cyan
  pltd:"#795548", oil:"#795548",
  plts:"#ffffff", solar:"#ffffff",
  pltb:"#ff4081", wind:"#ff4081",
  biomass:"#455a64"
};
const warna = j => WARNA[(j || "").toLowerCase()] || "#757575";

async function ambilData(jenis) {
  const url = jenis ? `${API_URL}?jenis=${encodeURIComponent(jenis)}` : API_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Data pembangkit gagal dimuat. Cek Apache, MySQL, dan api/koneksi.php.");
  return res.json();
}