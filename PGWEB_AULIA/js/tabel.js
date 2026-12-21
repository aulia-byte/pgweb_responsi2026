ambilData().then(fc => {
  const rows = fc.features.map(f => f.properties);
  const tb = document.querySelector("#tabel tbody");
  const cari = document.getElementById("cari");
  const info = document.getElementById("info");
  const render = () => {
    const q = cari.value.toLowerCase();
    const hasil = rows.filter(p => Object.values(p).join(" ").toLowerCase().includes(q));
    info.textContent = `${hasil.length} dari ${rows.length} pembangkit`;
    tb.innerHTML = hasil.map(p => `
      <tr style="cursor:pointer" onclick="location.href='peta.html?id=${p.id}'">
        <td>${p.nama}</td>
        <td><span class="badge-jenis" style="background:${warna(p.jenis)}">${p.jenis}</span></td>
        <td class="text-end">${p.kapasitas_mw ?? "-"}</td>
        <td>${p.kabupaten ?? "-"}</td>
        <td>${p.sumber ?? "-"}</td></tr>`).join("");
  };
  cari.oninput = render;
  render();
}).catch(e => alert(e.message));
