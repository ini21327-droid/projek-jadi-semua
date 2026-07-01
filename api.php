<?php
// api.php - Backend REST API & DB Syncer for SIM Perkebunan
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Pre-flight check for CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once 'config.php';

// Helper: Map camelCase to snake_case
function toSnakeCase($key) {
    if ($key === 'masaKerja') return 'masa_kerja';
    if ($key === 'checkIn') return 'check_in';
    if ($key === 'checkOut') return 'check_out';
    return $key;
}

// Helper: Map snake_case to camelCase
function toCamelCase($key) {
    if ($key === 'masa_kerja') return 'masaKerja';
    if ($key === 'check_in') return 'checkIn';
    if ($key === 'check_out') return 'checkOut';
    return $key;
}

$dsn = "mysql:host=" . DB_HOST . ";charset=" . DB_CHARSET;
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    // 1. Connect without db name first
    $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    
    // 2. Create database if it doesn't exist
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `" . DB_NAME . "` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci");
    $pdo->exec("USE `" . DB_NAME . "`");
    
    // 3. Auto-import database.sql if 'users' table is missing
    $stmt = $pdo->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount() === 0) {
        $sqlFile = __DIR__ . '/database.sql';
        if (file_exists($sqlFile)) {
            $sql = file_get_contents($sqlFile);
            
            // Basic SQL statement splitter that filters comments
            $lines = explode("\n", $sql);
            $cleanSql = "";
            foreach ($lines as $line) {
                $trimmed = trim($line);
                if ($trimmed === "" || strpos($trimmed, "--") === 0 || strpos($trimmed, "#") === 0) {
                    continue;
                }
                $cleanSql .= $line . "\n";
            }
            
            $queries = explode(";", $cleanSql);
            foreach ($queries as $query) {
                $query = trim($query);
                if (!empty($query)) {
                    // Do not run USE statement again since we are connected to DB_NAME
                    if (stripos($query, 'USE ') === 0 || stripos($query, 'CREATE DATABASE ') === 0) {
                        continue;
                    }
                    $pdo->exec($query);
                }
            }
        } else {
            throw new Exception("Schema file database.sql not found in Zikri directory.");
        }
    }
} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Database connection/initialization failed: " . $e->getMessage()
    ]);
    exit;
}

$action = $_GET['action'] ?? '';
$allowedTables = [
    'users', 'karyawan', 'lahan', 'panen', 'absensi', 'gudang', 
    'riwayat_barang_masuk', 'riwayat_barang_keluar', 'distribusi', 
    'keuangan', 'jadwal', 'tugas', 'target'
];

if ($action === 'get_all') {
    try {
        $data = [];
        foreach ($allowedTables as $table) {
            $stmt = $pdo->query("SELECT * FROM `$table`");
            $rows = $stmt->fetchAll();
            
            $mappedRows = [];
            foreach ($rows as $row) {
                $mappedRow = [];
                foreach ($row as $col => $val) {
                    // Cast numeric values to correct types
                    if (is_numeric($val)) {
                        if (strpos($val, '.') !== false) {
                            $val = (float)$val;
                        } else {
                            $val = (int)$val;
                        }
                    }
                    $jsKey = toCamelCase($col);
                    $mappedRow[$jsKey] = $val;
                }
                $mappedRows[] = $mappedRow;
            }
            $data[$table] = $mappedRows;
        }
        
        echo json_encode([
            "status" => "success",
            "data" => $data
        ]);
    } catch (Exception $e) {
        echo json_encode([
            "status" => "error",
            "message" => "Failed to retrieve data: " . $e->getMessage()
        ]);
    }
    exit;
}

if ($action === 'set_data') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        echo json_encode(["status" => "error", "message" => "Method not allowed"]);
        exit;
    }
    
    $payload = json_decode(file_get_contents('php://input'), true);
    $key = $payload['key'] ?? null;
    $value = $payload['value'] ?? null;
    
    if (!$key || !is_array($value)) {
        echo json_encode(["status" => "error", "message" => "Invalid params"]);
        exit;
    }
    
    if (!in_array($key, $allowedTables)) {
        echo json_encode(["status" => "error", "message" => "Unauthorized database key: $key"]);
        exit;
    }
    
    $pdo->beginTransaction();
    try {
        // Clear previous entries
        $pdo->exec("DELETE FROM `$key`");
        
        if (!empty($value)) {
            // Get actual columns from DB table to keep bindings consistent
            $stmtCol = $pdo->query("DESCRIBE `$key`");
            $tableColumns = [];
            while ($colRow = $stmtCol->fetch()) {
                $tableColumns[] = $colRow['Field'];
            }
            
            // Build query using actual table columns
            $colNames = implode(', ', array_map(function($c) { return "`$c`"; }, $tableColumns));
            $placeholders = implode(', ', array_map(function($c) { return ":$c"; }, $tableColumns));
            
            $sql = "INSERT INTO `$key` ($colNames) VALUES ($placeholders)";
            $stmt = $pdo->prepare($sql);
            
            foreach ($value as $row) {
                $params = [];
                foreach ($tableColumns as $col) {
                    $jsKey = toCamelCase($col);
                    if (array_key_exists($jsKey, $row)) {
                        $params[$col] = $row[$jsKey];
                    } else {
                        $params[$col] = null;
                    }
                }
                $stmt->execute($params);
            }
        }
        
        $pdo->commit();
        echo json_encode(["status" => "success"]);
    } catch (Exception $e) {
        $pdo->rollBack();
        echo json_encode([
            "status" => "error",
            "message" => "Failed to save table '$key': " . $e->getMessage()
        ]);
    }
    exit;
}

// Fallback response
echo json_encode(["status" => "error", "message" => "Unknown action"]);
