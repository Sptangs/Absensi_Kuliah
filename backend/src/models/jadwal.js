const koneksi = require("../config/db");

const selectJadwal = (callback) => {
    koneksi.query("SELECT * FROM jadwal", callback);
};

const insertJadwal = (nip, id_mk, kelas, hari, jam_mulai, jam_selesai, ruang, callback) => {
    const q = `
        INSERT INTO jadwal(nip, id_mk, kelas, hari, jam_mulai, jam_selesai, ruang)
        VALUES(?,?,?,?,?,?,?)
    `;
    koneksi.query(q, [nip, id_mk, kelas, hari, jam_mulai, jam_selesai, ruang], callback);
};

const deleteJadwal = (id_jadwal, callback) => {
    koneksi.query("DELETE FROM jadwal WHERE id_jadwal=?", [id_jadwal], callback);
};

module.exports = {
    selectJadwal,
    insertJadwal,
    deleteJadwal,
};