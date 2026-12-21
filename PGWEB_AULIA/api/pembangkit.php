<?php
header("Content-Type: application/json; charset=utf-8");
require "koneksi.php";

$sql = "SELECT id, nama, jenis, kapasitas_mw, kabupaten, latitude, longitude, sumber
        FROM listrik_jawatengah";

if (!empty($_GET["jenis"])) {
    $stmt = $conn->prepare($sql . " WHERE jenis = ?");
    $stmt->bind_param("s", $_GET["jenis"]);
} else {
    $stmt = $conn->prepare($sql);
}

$stmt->execute();
$result = $stmt->get_result();

$features = [];
while ($row = $result->fetch_assoc()) {
    $features[] = [
        "type" => "Feature",
        "geometry" => [
            "type" => "Point",
            // GeoJSON urutannya [longitude, latitude]
            "coordinates" => [(float)$row["longitude"], (float)$row["latitude"]]
        ],
        "properties" => [
            "id"           => (int)$row["id"],
            "nama"         => $row["nama"],
            "jenis"        => $row["jenis"],
            "kapasitas_mw" => (float)$row["kapasitas_mw"],
            "kabupaten"    => $row["kabupaten"],
            "sumber"       => $row["sumber"]
        ]
    ];
}

echo json_encode([
    "type" => "FeatureCollection",
    "features" => $features
], JSON_UNESCAPED_UNICODE);