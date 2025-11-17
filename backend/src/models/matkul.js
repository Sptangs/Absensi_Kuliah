const koneksi = require("../config/db");

const selectMatkul = (callback) => {
    koneksi.query("SELECT * FROM matakuliah", callback);
};

const selectMatkulById = (id, callback) => {
    const q = "SELECT * FROM matakuliah  where id =?";
    koneksi.query(q, [id], callback)
};

const insertMatkul = (kode_mk, nama_mk, sks, callback) => {
    const q = "INSERT INTO matakuliah(kode_mk, nama_mk, sks) VALUES(?,?,?)";
    koneksi.query(q, [kode_mk, nama_mk, sks], callback);
};

const updateMatkul = (id_mk, kode_mk, nama_mk, sks, callback) => {
    const q =
        "UPDATE matakuliah SET kode_mk=?, nama_mk=?, sks=?, updated_at=NOW() WHERE id_mk=?";
    koneksi.query(q, [kode_mk, nama_mk, sks, id_mk], callback);
};

const deleteMatkul = (id_mk, callback) => {
    koneksi.query("DELETE FROM matakuliah WHERE id_mk=?", [id_mk], callback);
};

module.exports = {
    selectMatkul,
    insertMatkul,
    updateMatkul,
    deleteMatkul,
    selectMatkulById,
};
