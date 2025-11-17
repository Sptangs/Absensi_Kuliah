const MatKul = require("../models/matkul");

const index = (req, res) => {
    MatKul.selectMatkul((err, result) => {
        if(err){
            return res.status(500).json({error: err.message});
        }
        if(result.lenght === 0){
            return res.status(404).json({message:"Mata Kuliah Kosong"});
        }
        res.status(200).json(result)
    })
}

const StoreMatkul = (req, res) => {
    const {kode_mk, nama_mk, sks} = req.body;
    MatKul.insertMatkul(kode_mk, nama_mk, sks, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message});
        }
        res
            .status(201)
            .json({message:"Data Mata Kuliah Berhasil Disimpan", MatKulId: result.insertId})
    })
}

const EditMatkul = (req, res) => {
    const {id_mk} = req.params;
    const {kode_mk, nama_mk, sks} = req.body;

    MatKul.updateMatkul(id_mk,kode_mk, nama_mk, sks, (err, result) => {
        if(err){
            return res.status(500).json({ error: err.message});
        }
        return res.status(200).json("Update Data Berhasil")
    })
}

const showMatkul = (req, res) => {
    const{id_mk} = req.params;

    MatKul.selectMatkulById(id_mk, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message});
        }
        if(result.lenght === 0){
            return res.status(404).json({message: 'Matkul Tidak Ada'});
        }
        return res.status(200).json(result[0]);
    })
}

const destroyMatkul= (req, res) => {
    const {id_mk} = req.params;
    MatKul.deleteMatkul(id_mk, (err, result) => {
        if(err){
            return res.status(500).json({error: err.message})
        }
        return res.status(200).json("data berhasi di hapus")
    })
};

module.exports = {
    index,
    showMatkul,
    EditMatkul,
    StoreMatkul,
    destroyMatkul
}


