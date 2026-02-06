// Data Peserta Sesuai Requirement Tugas
const dataPeserta = [
    { id: "AFB-DM05-001", nama: "Andi Susanto", instansi: "CV Maju Jaya", status: "Lunas" },
    { id: "AFB-DM05-002", nama: "Bunga Citra", instansi: "Pribadi", status: "Belum Bayar" },
    { id: "AFB-DM05-003", nama: "Candra Kurniawan", instansi: "PT Sejahtera", status: "Lunas" },
    { id: "AFB-DM05-004", nama: "Dewi Lestari", instansi: "Umum", status: "Lunas" },
    { id: "AFB-DM05-005", nama: "Eko Prasetyo", instansi: "UMKM Bakso Enak", status: "Lunas" }
];

// Fungsi Menampilkan Data
function renderTable(data) {
    const tbody = document.getElementById('bodyPeserta');
    tbody.innerHTML = '';

    data.forEach(p => {
        const row = document.createElement('tr');
        
        // Highlight jika belum bayar (Tugas 3)
        if (p.status === "Belum Bayar") {
            row.classList.add('table-warning');
        }

        row.innerHTML = `
            <td class="ps-4 font-monospace text-muted small">${p.id}</td>
            <td>
                <span class="fw-bold text-dark clickable-name" onclick="detailPeserta('${p.nama}')">
                    ${p.nama}
                </span>
            </td>
            <td>${p.instansi}</td>
            <td class="text-center">
                <span class="badge ${p.status === 'Lunas' ? 'bg-success' : 'bg-danger'}">
                    ${p.status}
                </span>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Fungsi Filter (Tugas 3)
function filterStatus(status) {
    // Alert Sederhana (Interaksi Dasar)
    alert("Filter terpilih: " + status);

    if (status === 'all') {
        renderTable(dataPeserta);
    } else {
        const filtered = dataPeserta.filter(p => p.status === status);
        renderTable(filtered);
    }
}

// Fungsi Alert Nama (Tugas 3)
function detailPeserta(nama) {
    alert("Informasi Detail: Peserta atas nama " + nama);
}

// Load Awal
document.addEventListener('DOMContentLoaded', () => {
    renderTable(dataPeserta);
});