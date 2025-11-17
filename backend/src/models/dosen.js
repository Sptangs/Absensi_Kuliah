const koneksi = require("../config/db");
const bcrypt = require("bcrypt");

const selectDosen = (callback) => {
    koneksi.query("SELECT * FROM dosen", callback);
};

const selectDosenByEmail = (email, callback) => {
    koneksi.query("SELECT * FROM dosen WHERE email=?", [email], callback);
};

const selectDosenByNip = (nip, callback) => {
    koneksi.query("SELECT * FROM dosen WHERE nip=?", [nip], callback);
};

const insertDosen = (nip, nama, email, password, prodi, wajah, callback) => {
    const hash = bcrypt.hashSync(password, 10);
    const wajahJSON = wajah ? JSON.stringify(wajah) : null;

    const q = `
        INSERT INTO dosen(nip, nama, email, password, prodi, wajah)
        VALUES(?, ?, ?, ?, ?, ?)
    `;
    koneksi.query(q, [nip, nama, email, hash, prodi, wajahJSON], callback);
};

const updateDosen = (nip, nama, email, password, prodi, wajah, callback) => {
    let wajahJSON = wajah ? JSON.stringify(wajah) : null;

    if (password) {
        const hash = bcrypt.hashSync(password, 10);
        const q =
            "UPDATE dosen SET nama=?, email=?, password=?, prodi=?, wajah=?, updated_at=NOW() WHERE nip=?";
        koneksi.query(q, [nama, email, hash, prodi, wajahJSON, nip], callback);
    } else {
        const q =
            "UPDATE dosen SET nama=?, email=?, prodi=?, wajah=?, updated_at=NOW() WHERE nip=?";
        koneksi.query(q, [nama, email, prodi, wajahJSON, nip], callback);
    }
};

const deleteDosen = (nip, callback) => {
    koneksi.query("DELETE FROM dosen WHERE nip=?", [nip], callback);
};

module.exports = {
    selectDosen,
    selectDosenByEmail,
    selectDosenByNip,
    insertDosen,
    updateDosen,
    deleteDosen,
};
