import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import config from "./config/config.js";
import connectDB from "./config/db.js";
import routes from "./routes/route.js";

const app = express();
app.set("trust proxy", 1);

app.use(
  cors({
    methods: ["GET", "POST", "PATCH", "DELETE"],
    origin: [
      "http://localhost:5173",
      "https://note-app-eight-phi-12.vercel.app",
    ],
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/v1", routes);

const server = async () => {
  try {
    await connectDB();

    app.listen(config.port, () =>
      console.log(`Server running on http://localhost:${config.port}`),
    );
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

server();
