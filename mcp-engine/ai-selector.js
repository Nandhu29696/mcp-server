// ai-selector.js - selects the best tool based on user input using LLM

const axios = require("axios");

const OLLAMA_URL = "http://localhost:11434/api/generate";

const toolsDefinition = [
  {
    name: "searchPatient",
    description: "Search patient by name",
    parameters: { name: "string" },
  },
  {
    name: "getDoctorAvailability",
    description: "Get available doctors",
    parameters: {},
  },
  {
    name: "bookAppointment",
    description: "Book appointment",
    parameters: {
      patientId: "string",
      doctorId: "string",
      date: "YYYY-MM-DD",
    },
  },
];

// 🔧 Extract JSON safely from LLM response
function extractJSON(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    const match = text.match(/\{[\s\S]*\}/); // find JSON block
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch (err) {
        return null;
      }
    }
    return null;
  }
}

// 🧠 Normalize params (important)
function cleanParams(params = {}) {
  const cleaned = { ...params };

  // ❌ Remove fake function strings
  Object.keys(cleaned).forEach((key) => {
    if (
      typeof cleaned[key] === "string" &&
      cleaned[key].includes("(") &&
      cleaned[key].includes(")")
    ) {
      delete cleaned[key]; // remove invalid AI output
    }
  });

  // ✅ Fix date
  if (cleaned.date) {
    const d = new Date(cleaned.date);
    if (!isNaN(d)) {
      cleaned.date = d.toISOString().split("T")[0];
    } else {
      delete cleaned.date;
    }
  }

  return cleaned;
}

// 🧠 fallback if AI fails
function fallbackRule(input) {
  input = input.toLowerCase();

  if (input.includes("appointment")) {
    return {
      toolName: "bookAppointment",
      params: {},
    };
  }

  if (input.includes("doctor")) {
    return {
      toolName: "getDoctorAvailability",
      params: {},
    };
  }

  if (input.includes("patient")) {
    const words = input.split(" ");
    return {
      toolName: "searchPatient",
      params: { name: words[words.length - 1] || "" },
    };
  }

  return {
    toolName: "getDoctorAvailability",
    params: {},
  };
}

// 🚀 MAIN FUNCTION
async function selectTool(userInput) {
  const prompt = `
You are a strict AI tool selector for a healthcare system.

Available tools:
${JSON.stringify(toolsDefinition, null, 2)}

User input: "${userInput}"

STRICT RULES:
- NEVER return function calls like:
  searchPatient(...)
  getDoctorAvailability()
- ONLY return raw values
- Example:

CORRECT:
{
  "toolName": "bookAppointment",
  "params": {
    "name": "Ravi Kumar",
    "date": "2026-04-28"
  }
}

WRONG:
{
  "patientId": "searchPatient(name='Ravi')"
}

RULES:
- Use ONLY these exact tool names:
  searchPatient, getDoctorAvailability, bookAppointment
- Return ONLY JSON
- No explanation
- If unsure, choose best matching tool

If user mentions medical issue:
- "chest pain" → cardiologist
- "tooth pain" → dentist
- "headache" → neurologist

Include "specialization" in params if possible.

FORMAT:
{
  "toolName": "exact_tool_name",
  "params": {
    "name": "...",
    "patientId": "...",
    "doctorId": "...",
    "date": "YYYY-MM-DD"
  }
}

DATE RULES:
- "today" → current date
- "tomorrow" → next date
- Format strictly YYYY-MM-DD
- NEVER return "Invalid date"
`;

  try {
    const response = await axios.post(OLLAMA_URL, {
      model: "llama3",
      prompt,
      stream: false,
    });

    const rawText = response.data.response?.trim();

    console.log("🧠 AI RAW:", rawText);

    const parsed = extractJSON(rawText);

    if (!parsed || !parsed.toolName) {
      throw new Error("Invalid AI JSON");
    }

    return {
      toolName: parsed.toolName,
      params: cleanParams(parsed.params),
    };

  } catch (err) {
    console.error("❌ AI Selector Error:", err.message);

    return fallbackRule(userInput);
  }
}

module.exports = { selectTool };