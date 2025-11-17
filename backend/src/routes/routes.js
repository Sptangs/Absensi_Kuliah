const express = require("express");
const router = express.Router();
const authJWT = require("../middleware/authMiddleware");
const UserController = require("../controllers/userController");
const MahasiswaController = require("../controllers/mahasiswaController");
const DosenController = require("../controllers/dosenController");
const MatkulController = require("../controllers/matkulController");
const jadwalController = require("../controllers/jadwalController");

router.get("/users", authJWT,UserController.index);
router.get("/users/:id", authJWT,UserController.showUser);
router.post("/users", UserController.StoreUser);
router.put("/users/:id",authJWT, UserController.editUser);
router.delete("/users/:id", authJWT,UserController.destroyUser);
router.post("/login", UserController.Login);

router.get("/mahasiswa", authJWT, MahasiswaController.index);
router.get("/mahasiswa/:id", authJWT, MahasiswaController.showMahasiswa);
router.post("/mahasiswa", MahasiswaController.storeMahasiswa);
router.put("/mahasiswa/:nim",authJWT, MahasiswaController.editMahasiswa);
router.delete("/mahasiswa/:id", authJWT,MahasiswaController.destroyMahasiswa);
router.post("/loginM", MahasiswaController.loginMahasiswa);

router.get("/dosen", authJWT, DosenController.index);
router.get("/dosen/:nip", authJWT, DosenController.showDosen);
router.post("/dosen", DosenController.storeDosen);
router.put("/dosen/:nip", authJWT, DosenController.editDosen);
router.delete("/dosen/:nip", authJWT, DosenController.destroyDosen);
router.post("/loginD", DosenController.loginDosen)

router.get("/matkul", authJWT, MatkulController.index);
router.get("/matkul/:id_mk", authJWT,MatkulController.showMatkul);
router.post("/matkul", MatkulController.StoreMatkul);
router.put("/matkul/:id_mk", authJWT, MatkulController.EditMatkul);
router.delete("/matkul/:id_mk", authJWT, MatkulController.destroyMatkul);

router.get("/jadwal", authJWT, jadwalController.indexJadwal);
router.post("/jadwal", authJWT, jadwalController.storeJadwal);
router.delete("/jadwal/:id_jadwal", authJWT, jadwalController.destroyJadwal);
module.exports = router;