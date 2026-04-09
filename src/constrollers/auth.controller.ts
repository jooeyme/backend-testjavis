import type { Request, Response } from "express";
import prisma from "../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { isValidEmail } from "../utils/emailValidator.js";

export const register = async (req: Request, res: Response): Promise<any> => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "Semua field harus diisi" });
        }

        if (name.length < 3) {
            return res.status(400).json({ message: "Nama minimal 3 karakter" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password minimal 6 karakter" });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "Format email tidak valid" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "password tidak match"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword
            }
        });
        return res.status(201).json(user);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const login = async (req: Request, res: Response): Promise<any> => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email dan password harus diisi" });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({ message: "Format email tidak valid" });
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });

        console.log(user)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        console.log(isMatch)

        if (!isMatch) {
            return res.status(400).json({
                message: "invalid password"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET as string,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        })

        res.status(200).json({
            message: "Login success",
            user: { id: user.id, email: user.email, name: user.name }
        });
    } catch (error) {
        res.status(500).json({ error })
    }
}

export const logout = (req: Request, res: Response) => {
    res.clearCookie("token");

    res.json({
        message: "Logged out"
    });
};