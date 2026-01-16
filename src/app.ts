import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { JwtPayload } from "jsonwebtoken";
import { authRouter, protectedRouter } from "./routes";

const app = express();

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.use("/auth", authRouter);
app.use("/protected", protectedRouter);

export default app;
