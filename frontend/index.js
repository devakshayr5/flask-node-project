const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Node frontend running");
});

app.post("/send", async (req, res) => {
  try {
    const response = await axios.post(
      "http://172-31-27-165:5000/submit",
      req.body
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).send(err.toString());
  }
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
