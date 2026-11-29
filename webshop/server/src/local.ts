import { app } from "./index.js";

const PORT = Number(process.env.PORT) || 3000;

app.get("/", (req, res) => {
  res.send("testtest");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server up and running on port: ${PORT}`);
});
