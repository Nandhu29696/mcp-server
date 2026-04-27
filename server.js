const app = require('./app');

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`MCP Server running on port ${PORT}`);
});