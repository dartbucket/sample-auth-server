import { Router } from "express";
import { ProtectedController } from "../controller/protected.controller";
import container from "../di/container";
import { authenticate } from "../middleware/authMiddleware";

const protectedRouter = Router();

const protectedController = container.get(ProtectedController);

protectedRouter.get("/data", authenticate, protectedController.getData);

export default protectedRouter;
