const router = require("express").Router();
const ctrl = require("../controllers/patient.controller");

// ✅ Correct paths
router.post("/add", ctrl.createPatient);
router.get("/", ctrl.getPatients);

module.exports = router;