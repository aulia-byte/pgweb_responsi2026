// Ganti sesuai GeoServer-mu setelah layer dipublikasikan
const WMS_URL = "http://localhost:8080/geoserver/pgweb_aulia/wms";
const WMS_LAYER = "pgweb_aulia:JATENG_KABKOTA";

const map = L.map("map").setView([-7.15, 110.14], 8);
const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {maxZoom: 19, attribution: "&copy; OpenStreetMap"}).addTo(map);

const wmsBatas = L.tileLayer.wms(WMS_URL,
  {layers: WMS_LAYER, format: "image/png", transparent: true});

const cluster = L.markerClusterGroup({disableClusteringAtZoom: 1}).addTo(map);   // plugin MarkerCluster
L.control.layers(null,
  {"Pembangkit": cluster, "Batas Kabupaten (WMS)": wmsBatas}).addTo(map);

const markers = {};
let semua = null;
const radius = () => 8;

function tampil(jenis) {
  cluster.clearLayers();
  semua.features.filter(f => !jenis || f.properties.jenis === jenis).forEach(f => {
    const p = f.properties, [lng, lat] = f.geometry.coordinates;
    const m = L.circleMarker([lat, lng], {radius: radius(p.kapasitas_mw), color: "#fff",
      weight: 1, fillColor: warna(p.jenis), fillOpacity: 0.85});
    m.bindPopup(`<b>${p.nama}</b><br>Jenis: ${p.jenis}<br>Kapasitas: ${p.kapasitas_mw ?? "-"} MW`
      + `<br>Kabupaten: ${p.kabupaten ?? "-"}`
      + `<br><small>Sumber: ${p.sumber ?? "-"}</small>`);
    markers[p.id] = m;
    cluster.addLayer(m);
  });
}

function legenda(daftar) {
  const lg = L.control({position: "bottomright"});
  lg.onAdd = () => {
    const d = L.DomUtil.create("div", "legend");
    d.innerHTML = "<b>Jenis</b><br>" + daftar.map(j => `<i style="background:${warna(j)}"></i>${j}`).join("<br>")
      + "<br><small>Ukuran = kapasitas (MW)</small>";
    return d;
  };
  lg.addTo(map);
}

ambilData().then(fc => {
  semua = fc;
  const jenis = [...new Set(fc.features.map(f => f.properties.jenis))].sort();
  const sel = document.getElementById("filterJenis");
  jenis.forEach(j => sel.add(new Option(j, j)));
  sel.onchange = () => tampil(sel.value);
  legenda(jenis);
  tampil("");
  const id = new URLSearchParams(location.search).get("id");   // dari klik baris tabel
  if (id && markers[id]) cluster.zoomToShowLayer(markers[id], () => markers[id].openPopup());
}).catch(e => alert(e.message));