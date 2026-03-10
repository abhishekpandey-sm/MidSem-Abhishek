import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../db";
import ENV from "../utils/config";
import { registerSchema, loginSchema} from "../utils/type";
import { safeParse } from "zod";


export const register = async (req: Request, res: Response) => {
    const { success, data, error } = registerSchema.safeParse(req.body);
    if (!success) {
        return res.status(400).json({ message: error.message });
    }
    const { email, password, name } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: { email, password: hashedPassword, name },
    });

    return res.status(201).json({
        message: "Signup successful",
        user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt },
    });
};

export async function login(req: Request, res: Response) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.message
      });
    }

    console.log("Correct inputs");

    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    console.log(user);
    if (!user) {
      return res.status(404).json({
        message: "User does not exist, please signup first",
      });
    }

    const isValid = await bcrypt.compare(password, user.password);
    console.log(isValid);
    if (!isValid) {
      return res.status(400).json({
        message: "Incorret password",
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
      }, ENV.JWT_SECRET
    );

    return res.status(200).json({
      message: "Login successful",
      token: token,
    });

  } catch(error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}