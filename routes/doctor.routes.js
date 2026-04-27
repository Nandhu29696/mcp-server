const router = require("express").Router();
const ctrl = require("../controllers/doctor.controller");

// Create doctor
router.post("/", ctrl.createDoctor);

// Get all doctors
router.get("/", ctrl.getDoctors);

// Get only available doctors
router.get("/available", ctrl.getAvailableDoctors);

// Update availability
router.put("/:id/availability", ctrl.updateAvailability);

module.exports = router;