const tabelBarang = document.getElementById("tabel_barang");
const formBarang = document.getElementById("formBarang");
const alertBox = document.getElementById("alert");

async function getTable() {
    const response = await fetch("http://localhost/api-toko/get_barang.php");
    const hasil = await response.json();

    tabelBarang.innerHTML = "";

    hasil.data.forEach((barang) => {
        tabelBarang.innerHTML += `
            <tr class="text-center hover:bg-gray-100">
                <td class="p-3 border">${barang.id}</td>
                <td class="p-3 border">${barang.nama_barang}</td>
                <td class="p-3 border text-green-600 font-bold">Rp ${barang.harga}</td>
            </tr>
        `;
    });
}

formBarang.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nama_barang = document.getElementById("nama_barang").value;
    const harga = document.getElementById("harga").value;

    const formData = new FormData();
    formData.append("nama_barang", nama_barang);
    formData.append("harga", harga);

    const response = await fetch("http://localhost/api-toko/tambah_barang.php", {
        method: "POST",
        body: formData
    });

    const hasil = await response.json();

    if (hasil.status === "success") {
        formBarang.reset();

        alertBox.innerHTML = "Data berhasil disimpan";
        alertBox.className = "mb-4 p-3 rounded bg-green-100 text-green-700";

        setTimeout(() => {
            alertBox.className = "hidden";
        }, 2000);

        getTable();
    } else {
        alertBox.innerHTML = "Gagal menyimpan data";
        alertBox.className = "mb-4 p-3 rounded bg-red-100 text-red-700";
    }
});

getTable();