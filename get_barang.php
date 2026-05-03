<?php
header('Content-Type: application/json');

$koneksi = mysqli_connect(
    "127.0.0.1",
    "root",
    "",
    "db_toko"
);

if (!$koneksi) {
    die(json_encode([
        "status" => "error",
        "message" => mysqli_connect_error()
    ]));
}

$query = mysqli_query($koneksi, "SELECT * FROM barang");

$data = [];

while ($row = mysqli_fetch_assoc($query)) {
    $data[] = $row;
}

echo json_encode([
    "status" => "success",
    "data" => $data
]);
?>