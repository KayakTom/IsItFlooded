<?php
$host = "root";      
$user = "root";  
$pass = "";  
$dbname = "IsItFlooded";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>