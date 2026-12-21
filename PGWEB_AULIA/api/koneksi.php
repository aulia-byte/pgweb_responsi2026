<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "pembangkit_listrik";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    http_response_code(500);
    die(json_encode(["error" => "Koneksi database gagal"]));
}
$conn->set_charset("utf8mb4");