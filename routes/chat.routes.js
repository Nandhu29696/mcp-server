const router = require("express").Router();
const { executeFromChat } = require("../mcp-engine/engine");

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await executeFromChat(message);

    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;