// ------------------- TABEL CONNECTION ------------------
const mysql = require("mysql2");
const koneksi = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
});

// ------------------- TABEL BUILD ------------------
const createUsersTable = (koneksi) => {
    const q = `
    CREATE TABLE IF NOT EXISTS users(
        id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
        nama VARCHAR(100),
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin'),
        jurusan varchar(200),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- sudah ada
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- sudah ada
        deleted_at TIMESTAMP NULL  -- 🔥 tambahan soft delete
    )`;
    koneksi.query(q, (err) => {
        if (err) console.error("❌ Error membuat tabel users:", err.message);
        else console.log("✅ Table users dibuat");
    });
};

const createMahasiswaTable = (koneksi) => {
    const q = `create table if not exists mahasiswa(
        nim int primary key not null,
        nama varchar(100),
        email varchar(100) unique not null,
        password varchar(100) not null,
        kelas varchar(20),
        prodi varchar(100),
        jurusan varchar(100),
        tahun_angkatan int,
        wajah text,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- sudah ada
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- sudah ada
        deleted_at TIMESTAMP NULL  -- 🔥 tambahan soft delete
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("Error Buat Tabel Mahasiswa", err.stack);
            return;
        }
        console.log("Tabal Mahasiswa Berhasil Dibuat");
    })
};

const createTableDosen = (koneksi) => {
    const q = `create table if not exists dosen(
        nip int primary key not null,
        nama varchar(100),
        email varchar(100) unique not null,
        password varchar(255) not null,
        prodi varchar(100),
        wajah text,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- sudah ada
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- sudah ada
        deleted_at TIMESTAMP NULL  -- 🔥 tambahan soft delete
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("Error buat tabel dosen", err.stack);
            return;
        }
        console.log("Tabel Dosen Berhasil Dibuat");
    });
};

const createTableMatkul = (koneksi) => {
    const q = `create table if not exists matakuliah(
        id_mk int primary key not null auto_increment,
        kode_mk varchar(20) unique,
        nama_mk varchar(100),
        sks int,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,   -- 🔥 tambahan
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- 🔥 tambahan
        deleted_at TIMESTAMP NULL  -- 🔥 tambahan soft delete
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("Error Buat Tabel Mata Kuliah", err.stack);
            return;
        }
        console.log("Tabel Mata Kuliah Berhasil Dibuat");
    });
};

const createTableJadwal = (koneksi) => {
    const q = `create table if not exists jadwal(
        id_jadwal int auto_increment primary key not null,
        nip int,
        id_mk int,
        kelas varchar(20),
        hari ENUM('Senin','Selasa','Rabu','Kamis','Jumat'),
        jam_mulai TIME,
        jam_selesai TIME,
        ruang varchar(50),
        FOREIGN KEY (nip) REFERENCES dosen(nip) ON DELETE CASCADE,
        FOREIGN KEY (id_mk) REFERENCES matakuliah(id_mk) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- 🔥 tambahan
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- 🔥 tambahan
        deleted_at TIMESTAMP NULL -- 🔥 tambahan soft delete
    )`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("Error Buat Tabel Jadwal", err.stack);
            return;
        }
        console.log("Tabel Jadwal Berhasil Dibuat");
    });
};

const createTableAbsensi = (koneksi) => {
    const q = `CREATE TABLE IF NOT EXISTS absensi (
    id_absensi INT AUTO_INCREMENT PRIMARY KEY,
    id_jadwal INT,
    tanggal DATE,
    status ENUM('dibuka','ditutup') DEFAULT 'dibuka',
    FOREIGN KEY (id_jadwal) REFERENCES jadwal(id_jadwal) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
    deleted_at TIMESTAMP NULL 
)`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("Error Buat Tabel Absensi", err.stack);
            return;
        }
        console.log("Tabel Absensi Berhasil Dibuat");
    });
}

const createtableAbsensiDetail = (koneksi) => {
    const q = `CREATE TABLE IF NOT EXISTS absensi_detail (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_absensi INT,
    nim int,
    waktu_absen DATETIME,
    status ENUM('hadir','izin','alpha') DEFAULT 'hadir',
    wajah_cocok BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (id_absensi) REFERENCES absensi(id_absensi) ON DELETE CASCADE,
    FOREIGN KEY (nim) REFERENCES mahasiswa(nim) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
    deleted_at TIMESTAMP NULL 
)`;
    koneksi.query(q, (err, result) => {
        if (err) {
            console.error("Error Buat Tabel Absensi Detail", err.stack);
            return;
        }
        console.log("Tabel Absensi Detail Berhasil Dibuat");
    });
}

const migration = () => {
    koneksi.connect((err) => {
        if(err){
            console.error("Error Koneksi Ke Database", err.stack);
            return;
        }
        console.log("Berhasil Konek Mysql");
        koneksi.query(
            "CREATE DATABASE IF NOT EXISTS db_absensi",
            (err, result) => {
                if(err){
                    console.error("Error Membuat Dabatabe Absensi", err.stack);
                    return;
                }
                console.log("Database berhasil dibuat atau sudah ada");
                const db = require("../config/db");
                createUsersTable(db),
                createMahasiswaTable(db),
                createTableDosen(db),
                createTableMatkul(db),
                createTableJadwal(db),
                createTableAbsensi(db),
                createtableAbsensiDetail(db)
                koneksi.end();
            }
        )
    })
}

module.exports = migration;
