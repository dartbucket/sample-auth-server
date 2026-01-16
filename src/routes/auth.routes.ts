import { Router } from "express";
import { AuthController } from "../controller/auth.controller";
import container from "../di/container";

const authRouter = Router();

const authController = container.get(AuthController);

authRouter.post("/login", authController.login);
authRouter.post("/signup", authController.signup);

export default authRouter;
