const koneksi = require("../config/db");
const bcrypt = require("bcrypt");

// tampilkan semua mahasiswa
const selectMahasiswa = (callback) => {
    const q = "SELECT * FROM mahasiswa";
    koneksi.query(q, callback);
};

// cari mahasiswa berdasarkan email (untuk login)
const selectMahasiswaByEmail = (email, callback) => {
    const q = "SELECT * FROM mahasiswa WHERE email = ?";
    koneksi.query(q, [email], callback);
};

// cari berdasarkan NIM
const selectMahasiswaByNim = (nim, callback) => {
    const q = "SELECT * FROM mahasiswa WHERE nim = ?";
    koneksi.query(q, [nim], callback);
};

// insert mahasiswa + embedding wajah
const insertMahasiswa = (
    nim, nama, email, password, kelas, prodi, jurusan, tahun_angkatan, wajahEmbedding, callback
) => {
    const hash = bcrypt.hashSync(password, 10);

    // wajahEmbedding = array → simpan JSON.stringify
    const wajah = JSON.stringify(wajahEmbedding);

    const q = `
        INSERT INTO mahasiswa(nim, nama, email, password, kelas, prodi, jurusan, tahun_angkatan, wajah)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    koneksi.query(
        q,
        [nim, nama, email, hash, kelas, prodi, jurusan, tahun_angkatan, wajah],
        callback
    );
};

const updateMahasiswa = (
    nim, nama, email, password, kelas, prodi, jurusan, tahun_angkatan, wajahEmbedding, callback
) => {

    // jika wajahEmbedding ada → simpan JSON lagi
    const wajahUpdate = wajahEmbedding ? JSON.stringify(wajahEmbedding) : null;

    if (password) {
        const hash = bcrypt.hashSync(password, 10);

        const q = `
            UPDATE mahasiswa SET 
            nama=?, email=?, password=?, kelas=?, prodi=?, jurusan=?, tahun_angkatan=?, wajah=?, updated_at=NOW()
            WHERE nim=?
        `;
        koneksi.query(
            q,
            [nama, email, hash, kelas, prodi, jurusan, tahun_angkatan, wajahUpdate, nim],
            callback
        );
    } else {
        const q = `
            UPDATE mahasiswa SET 
            nama=?, email=?, kelas=?, prodi=?, jurusan=?, tahun_angkatan=?, wajah=?, updated_at=NOW()
            WHERE nim=?
        `;
        koneksi.query(
            q,
            [nama, email, kelas, prodi, jurusan, tahun_angkatan, wajahUpdate, nim],
            callback
        );
    }
};

// delete mahasiswa
const deleteMahasiswa = (nim, callback) => {
    const q = "DELETE FROM mahasiswa WHERE nim=?";
    koneksi.query(q, [nim], callback);
};

module.exports = {
    selectMahasiswa,
    selectMahasiswaByEmail,
    selectMahasiswaByNim,
    insertMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
};
