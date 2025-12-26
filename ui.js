function showPage(page) {
  const content = document.getElementById("content");

  if (page === "beranda") {
    content.innerHTML = `
      <div class="card">
        <h3>Selamat Datang</h3>
        <p>Gunakan aplikasi ini untuk memesan tiket kereta api dengan mudah.</p>
      </div>
    `;
  }

  if (page === "pesan") {
    content.innerHTML = `
      <h3>Pesan Tiket Kereta</h3>
      <input type="text" placeholder="Stasiun Asal"><br>
      <input type="text" placeholder="Stasiun Tujuan"><br>
      <button class="btn" onclick="pesanTiket()">Pesan Tiket</button>
    `;
  }

  if (page === "jadwal") {
    content.innerHTML = `
      <h3>Jadwal Kereta Api</h3>
      <table>
        <tr>
          <th>Kereta</th>
          <th>Jam</th>
        </tr>
        <tr>
          <td>Argo Bromo</td>
          <td>08:00</td>
        </tr>
      </table>
    `;
  }
}

function pesanTiket() {
  alert("Tiket kereta berhasil dipesan!");
}

// halaman default
showPage("beranda");