const Jadwal = require("../models/jadwal");

// ---------------- INDEX (Tampilkan semua jadwal) ----------------
const indexJadwal = (req, res) => {
    Jadwal.selectJadwal((err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Data jadwal kosong" });
        res.status(200).json(result);
    });
};

// ---------------- STORE (Tambah jadwal) ----------------
const storeJadwal = (req, res) => {
    const { nip, id_mk, kelas, hari, jam_mulai, jam_selesai, ruang } = req.body;

    Jadwal.insertJadwal(nip, id_mk, kelas, hari, jam_mulai, jam_selesai, ruang, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({
            message: "Jadwal berhasil ditambahkan",
            id_jadwal: result.insertId
        });
    });
};

// ---------------- DELETE (Hapus jadwal) ----------------
const destroyJadwal = (req, res) => {
    const { id_jadwal } = req.params;

    Jadwal.deleteJadwal(id_jadwal, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Jadwal berhasil dihapus" });
    });
};

module.exports = {
    indexJadwal,
    storeJadwal,
    destroyJadwal
};
