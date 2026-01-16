import {
  CreateUserInput,
  LoginInput,
  createUserInput,
  loginInput,
} from "../model/user/schema";
import { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { UserService } from "../service/user.service";
import asyncHandler from "../middleware/asyncHandler";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

@injectable()
export class AuthController {
  constructor(@inject(UserService) private authService: UserService) {}

  private generateToken(userId: string, email: string): string {
    const payload = { userId, email };
    const secret = process.env.JWT_SECRET || "some-random-secret-key";

    if (!secret) {
      throw new Error("JWT secret is not defined");
    }

    return jwt.sign(payload, secret, { expiresIn: "30d" });
  }

  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  private async comparePasswords(
    candidatePassword: string,
    userPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(candidatePassword, userPassword);
  }

  signup = asyncHandler(async (req: Request, res: Response) => {
    console.log(req.body);
    const validated = createUserInput.safeParse(req.body);
    if (!validated.success) {
      return res.status(400).json({ error: validated.error });
    }

    const existingUser = await this.authService.getUserByEmail(
      validated.data.email,
    );

    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    if (validated.data.password) {
      validated.data.password = await this.hashPassword(
        validated.data.password,
      );
    }

    const user = await this.authService.createUser({
      ...validated.data,
    });
    const token = this.generateToken(user._id.toString(), user.email);
    res.status(201).json({ user, token });
  });

  login = asyncHandler(async (req: Request, res: Response) => {
    console.log(req.body);
    const validated = loginInput.safeParse(req.body);
    if (!validated.success) {
      return res.status(400).json({ error: validated.error });
    }

    const user = await this.authService.getUserByEmail(validated.data.email);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isPasswordValid = await this.comparePasswords(
      validated.data.password,
      user.password!,
    );

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = this.generateToken(user._id.toString(), user.email);
    res.status(201).json({ user, token });
  });
}
