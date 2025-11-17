const koneksi = require("../config/db");

const selectAbsensi = (callback) => {
    koneksi.query("SELECT * FROM absensi", callback);
};

const insertAbsensi = (id_jadwal, tanggal, status, callback) => {
    const q = `
        INSERT INTO absensi(id_jadwal, tanggal, status)
        VALUES(?,?,?)
    `;
    koneksi.query(q, [id_jadwal, tanggal, status], callback);
};

const updateAbsensiStatus = (id_absensi, status, callback) => {
    const q = "UPDATE absensi SET status=?, updated_at=NOW() WHERE id_absensi=?";
    koneksi.query(q, [status, id_absensi], callback);
};

module.exports = {
    selectAbsensi,
    insertAbsensi,
    updateAbsensiStatus,
};
