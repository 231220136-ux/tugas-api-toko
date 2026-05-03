<?php
header("Content-Type: application/json");
include "koneksi.php";

$nama_barang = $_POST['nama_barang'] ?? '';
$harga = $_POST['harga'] ?? '';

if ($nama_barang == '' || $harga == '') {
    echo json_encode([
        "status" => "error",
        "message" => "Data kosong"
    ]);
    exit;
}

$query = mysqli_query($koneksi, "INSERT INTO barang (nama_barang, harga) VALUES ('$nama_barang', '$harga')");

if ($query) {
    echo json_encode([
        "status" => "success",
        "message" => "Berhasil tambah"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => mysqli_error($koneksi)
    ]);
}
?>