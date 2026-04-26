import client from "./db/client.js";
import app from "./app.js";

const PORT = 3000;

await client.connect();

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
