// engine.js - main MCP execution logic

const tools = require("../tools/registry");
const { selectTool } = require("./ai-selector");
const dayjs = require("dayjs");

// 🧠 extract patient name from text
function extractName(input) {
  const stopWords = [
    "book", "appointment", "for", "with",
    "doctor", "tomorrow", "today", "next",
    "on", "at"
  ];

  const words = input
    .toLowerCase()
    .replace(/[^\w\s]/g, "") // remove punctuation
    .split(" ")
    .filter(word => word && !stopWords.includes(word));

  // pick last meaningful word as name
  return words.length ? words[words.length - 1] : "";
}

// 🧠 parse date safely
function resolveDate(input, aiDate) {
  if (aiDate) return aiDate;

  const lower = input.toLowerCase();

  if (lower.includes("tomorrow")) {
    return dayjs().add(1, "day").format("YYYY-MM-DD");
  }

  if (lower.includes("today")) {
    return dayjs().format("YYYY-MM-DD");
  }

  return dayjs().format("YYYY-MM-DD"); // default today
}

// extract specialization from text
function extractSpecialization(input) {
  const map = {
    cardiologist: ["cardio", "heart", "chest pain"],
    dentist: ["tooth", "teeth", "dental"],
    neurologist: ["brain", "headache", "neuro"],
    orthopedist: ["bone", "leg pain", "fracture"],
    general: ["fever", "cold", "checkup"],
  };

  const text = input.toLowerCase();

  for (const [spec, keywords] of Object.entries(map)) {
    if (keywords.some(k => text.includes(k))) {
      return spec;
    }
  }

  return null; // no match
}

// 🚀 MAIN EXECUTION
const executeFromChat = async (userInput) => {
  try {
    const ai = await selectTool(userInput);

    console.log("🧠 AI:", ai);

    let { toolName, params } = ai;

    // 🔥 MULTI-STEP HANDLING
    if (toolName === "bookAppointment") {

      // 1️⃣ Resolve Patient
      let patientId = params?.patientId;

      // ❌ ignore invalid AI values
      if (!patientId || typeof patientId !== "string" || patientId.includes("(")) {

        const name = params?.name || extractName(userInput);

        console.log("🔍 Searching patient:", name);

        const patients = await tools.searchPatient({ name });

        if (!patients || patients.length === 0) {
          return {
            success: false,
            message: `No patient found with name ${name}`,
          };
        }

        patientId = patients[0].id;
      }

      // 2️⃣ Resolve Doctor
      let doctorId = params?.doctorId;

      if (!doctorId || typeof doctorId !== "string" || doctorId.includes("(")) {

        const specialization =
          params?.specialization || extractSpecialization(userInput);

        console.log("🩺 Detected specialization:", specialization);

        const doctors = await tools.getDoctorAvailability({
          specialization,
        });

        if (!doctors || doctors.length === 0) {
          return {
            success: false,
            message: specialization
              ? `No ${specialization} available`
              : "No doctors available",
          };
        }

        // 🔥 pick best doctor (random instead of first)
        const doctor = doctors[Math.floor(Math.random() * doctors.length)];

        doctorId = doctor.id;
      }

      // 3️⃣ Resolve Date
      const date = resolveDate(userInput, params?.date);

      // 4️⃣ Book Appointment
      const result = await tools.bookAppointment({
        patientId,
        doctorId,
        date,
      });

      return {
        success: true,
        flow: [
          "searchPatient",
          "getDoctorAvailability",
          "bookAppointment",
        ],
        data: {
          patientId,
          doctorId,
          date,
        },
        result,
      };
    }

    // 🔹 NORMAL SINGLE TOOL
    if (!tools[toolName]) {
      throw new Error("Tool not found");
    }

    const result = await tools[toolName](params || {});

    return {
      success: true,
      toolUsed: toolName,
      result,
    };

  } catch (err) {
    console.error("❌ MCP ERROR:", err.message);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

module.exports = { executeFromChat };