require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { connectDB } = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});


app.get('/', (req, res) => {
    res.json({ message: 'Welcome to HMS application.' })
})


// Routes
app.use("/patients", require("./routes/patient.routes"));
app.use("/doctors", require("./routes/doctor.routes"));
app.use("/appointments", require("./routes/appointment.routes"));
app.use("/chat", require("./routes/chat.routes"));