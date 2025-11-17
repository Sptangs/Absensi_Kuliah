const Mahasiswa = require("../models/mahasiswa");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ---------------- INDEX (Tampilkan semua mahasiswa) ----------------
const index = (req, res) => {
    Mahasiswa.selectMahasiswa((err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: "Data mahasiswa kosong" });
        }
        res.status(200).json(result);
    });
};

// ---------------- STORE (Tambah mahasiswa) ----------------
const storeMahasiswa = (req, res) => {
    const {
        nim,
        nama,
        email,
        password,
        kelas,
        prodi,
        jurusan,
        tahun_angkatan,
        wajah
    } = req.body;

    Mahasiswa.insertMahasiswa(
        nim,
        nama,
        email,
        password,
        kelas,
        prodi,
        jurusan,
        tahun_angkatan,
        wajah,
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({
                message: "Mahasiswa berhasil ditambahkan",
                nim: nim
            });
        }
    );
};

// ---------------- SHOW (Tampilkan berdasarkan NIM) ----------------
const showMahasiswa = (req, res) => {
    const { nim } = req.params;

    Mahasiswa.selectMahasiswaByNim(nim, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: "Mahasiswa tidak ditemukan" });
        }

        res.status(200).json(result[0]);
    });
};

// ---------------- UPDATE ----------------
const editMahasiswa = (req, res) => {
    const { nim } = req.params;

    const {
        nama,
        email,
        password,
        kelas,
        prodi,
        jurusan,
        tahun_angkatan,
        wajah
    } = req.body;

    Mahasiswa.updateMahasiswa(
        nim,
        nama,
        email,
        password,
        kelas,
        prodi,
        jurusan,
        tahun_angkatan,
        wajah,
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(200).json("Update data mahasiswa berhasil");
        }
    );
};

// ---------------- DELETE ----------------
const destroyMahasiswa = (req, res) => {
    const { nim } = req.params;

    Mahasiswa.deleteMahasiswa(nim, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json("Mahasiswa berhasil dihapus");
    });
};

// ---------------- LOGIN ----------------
const loginMahasiswa = (req, res) => {
    const { email, password } = req.body;

    Mahasiswa.selectMahasiswaByEmail(email, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: "Email tidak ditemukan" });
        }

        const mhs = result[0];

        const valid = bcrypt.compareSync(password, mhs.password);
        if (!valid) {
            return res.status(401).json({ message: "Password salah" });
        }

        const token = jwt.sign({ nim: mhs.nim }, "rahasia", { expiresIn: 86400 });
        res.status(200).json({ auth: true, token });
    });
};

module.exports = {
    index,
    storeMahasiswa,
    showMahasiswa,
    editMahasiswa,
    destroyMahasiswa,
    loginMahasiswa
};
