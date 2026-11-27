import express from "express";

const app = express();

app.use(express.json());
const port = process.env.PORT || 3000;

app.get("/", async (_, res) => {
  res.status(200).json("<div>Привет как дела у тебя</div>");
});

app.listen(port, () => {});
