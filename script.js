let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];

function render() {
  const tbody = document.getElementById("daftarPesanan");
if (!tbody) return;
tbody.innerHTML = "";
  let total = 0;

  pesanan.forEach((item, index) => {
    total += item.subtotal;
    tbody.innerHTML += `
      <tr>
        <td>${item.menu}</td>
        <td>Rp${item.harga.toLocaleString()}</td>
        <td>${item.jumlah}</td>
        <td>Rp${item.subtotal.toLocaleString()}</td>
        <td>
          <span class="hapus" onclick="hapusPesanan(${index})">Hapus</span>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalBayar").innerText =
    "Total: Rp" + total.toLocaleString();
}

function tambahPesanan() {
  const menuEl = document.getElementById("menu");
  const menu = menuEl.options[menuEl.selectedIndex].text;
  const harga = parseInt(menuEl.value);
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const subtotal = harga * jumlah;

  pesanan.push({ menu, harga, jumlah, subtotal });
  localStorage.setItem("pesanan", JSON.stringify(pesanan));
  render();
}

function hapusPesanan(index) {
  pesanan.splice(index, 1);
  localStorage.setItem("pesanan", JSON.stringify(pesanan));
  render();
}

if (document.getElementById("daftarPesanan")) {
  render();
}


function checkout() {
  if (pesanan.length === 0) {
    alert("Belum ada pesanan!");
    return;
  }

  // 🔹 Ambil nama
  const nama = document.getElementById("nama").value;

  if (!nama) {
    alert("Masukkan nama dulu!");
    return;
  }

  let total = pesanan.reduce((sum, item) => sum + item.subtotal, 0);

  // 🔹 Nomor admin
  let noAdmin = "6283890881440";

  // 🔹 Pesan WA
  let pesan = `Halo Admin, saya ${nama} ingin memesan:\n\n`;

  pesanan.forEach((item) => {
    pesan += `${item.menu} x${item.jumlah} = Rp${item.subtotal}\n`;
  });

  pesan += `\nTotal: Rp${total}`;

  // 🔹 Link WA
  let url = `https://wa.me/${noAdmin}?text=${encodeURIComponent(pesan)}`;

  // 🔹 Reset data
  localStorage.removeItem("pesanan");
  pesanan = [];
  render();

  alert(`Terima kasih ${nama}! Pesanan akan dikirim ke admin.`);

  window.open(url, "_blank");
}

// ================= ADMIN =================

function renderAdmin() {
  const tbody = document.getElementById("dataAdmin");
  if (!tbody) return; // Supaya tidak error di index.html

  tbody.innerHTML = "";
  let total = 0;

  let data = JSON.parse(localStorage.getItem("pesanan")) || [];

  data.forEach((item) => {
    total += item.subtotal;
    tbody.innerHTML += `
      <tr>
        <td>${item.menu}</td>
        <td>Rp${item.harga.toLocaleString()}</td>
        <td>${item.jumlah}</td>
        <td>Rp${item.subtotal.toLocaleString()}</td>
      </tr>
    `;
  });

  document.getElementById("totalAdmin").innerText =
    "Total: Rp" + total.toLocaleString();
}

function hapusSemua() {
  if (confirm("Yakin ingin menghapus semua pesanan?")) {
    localStorage.removeItem("pesanan");
    alert("Semua pesanan berhasil dihapus!");
    renderAdmin();
  }
}

function kembali() {
  window.location.href = "index.html";
}

renderAdmin();

// ================= LOGIN ADMIN =================

const ADMIN_PASSWORD = "12345"; // ganti password di sini

function loginAdmin() {
  const passwordInput = document.getElementById("password");
  if (!passwordInput) return;

  const inputPassword = passwordInput.value;

  if (inputPassword === ADMIN_PASSWORD) {
    localStorage.setItem("isAdmin", "true");
    alert("Login berhasil!");
    window.location.href = "admin.html";
  } else {
    alert("Password salah!");
  }
}


function logoutAdmin() {
  localStorage.removeItem("isAdmin");
  window.location.href = "index.html";
}