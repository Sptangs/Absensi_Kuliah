const Dosen = require("../models/dosen");
const bcrypt =require("bcrypt");
const jwt = require("jsonwebtoken");

const index = (req, res) => {
    Dosen.selectDosen((err, result) => {
        if(err){
            return res.status(500).json({error: err.message})
        }
        if (result.lenght === 0){
            return res.status(404).json({message:"Data Dosen Kosong"});
        }
        res.status(200).json(result);
    });
};

const storeDosen = (req, res) => {
    const {nip, nama, email, password, prodi, wajah} = req.body;
    Dosen.insertDosen(nip, nama, email, password, prodi, wajah, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message})
        }
        res.status(200).json({message:"Data Dosen Berhasil Disimpan", nip: nip })
    });
};

const editDosen = (req, res) => {
    const {nip} = req.params;
    const {nama, email, password, prodi, wajah} = req.body;
    Dosen.updateDosen(nip,nama, email, password, prodi, wajah, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message})
        }
        return res.status(200).json("Update Data Berhasil")
    });
};

const showDosen = (req, res) => {
    const {nip} = req.params;

    Dosen.selectDosenByNip(nip, (err, result) => {
        if(err){
            return res.status(500).json({ error: err.message})
        }
        if(result.lenght === 0 ){
            return res.status(404).json({message: "Data Dosen Tidak Ditemukan"})
        }
        res.status(200).json(result[0]);
    });
};

const destroyDosen = (req, res) => {
    const{nip} = req.params;
    Dosen.deleteDosen(nip, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message})
        }
        res.status(200).json("Data Dosen ")
    })
}

const loginDosen = (req, res) => {
    const {email, password} = req.body;
    Dosen.selectDosenByEmail(email, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message});
        }
        if(result.lenght === 0){
            return res.status(404).json({message:"Email Dosen Tidak Ditemukan"});
        }
        const dsn = result[0];
        const valid = bcrypt.compareSync(password, dsn.password);
        if(!valid){
            return res.status(401).json({message:"Password Salah"});
        }
        const token = jwt.sign({nip: dsn.nip}, "rahasia", {expiresIn:86400});
        res.status(200).json({auth: true, token})
    })
};

module.exports = {
    index,
    storeDosen,
    editDosen,
    showDosen,
    destroyDosen,
    loginDosen
};
