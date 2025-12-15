import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      //  add production url
    ],
    credentials: true,
  })
);

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from the server by Arindam",
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT,"0.0.0.0",() => {
  console.log(`Server is started at port ${PORT}`);
});
