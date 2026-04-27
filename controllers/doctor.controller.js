const { Doctor } = require("../models");

// Create doctor
exports.createDoctor = async (req, res) => {
  try {
    const data = await Doctor.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get all doctors
exports.getDoctors = async (req, res) => {
  try {
    const data = await Doctor.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get available doctors
exports.getAvailableDoctors = async (req, res) => {
  try {
    const data = await Doctor.findAll({
      where: { available: true },
    });
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Update availability
exports.updateAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { available } = req.body;

    await Doctor.update({ available }, { where: { id } });

    res.json({ message: "Availability updated" });
  } catch (err) {
    res.status(500).json(err);
  }
};