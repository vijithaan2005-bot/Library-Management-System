
import Admin from "../models/Admin";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";

export const adminRegister = async (req: Request, res: Response) => {
    try {
        // Only one admin account is allowed
        const adminCount = await Admin.countDocuments();

        if (adminCount >= 1) {
            return res.status(403).json({
                message: "Admin account already exists. Registration disabled."
            });
        }

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await Admin.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Admin registered successfully",
            userId: admin._id
        });

    } catch (error) {
        return res.status(500).json({
            message: "Registration failed"
        });
    }
};

export const adminLogin = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({
            email: email.toLowerCase().trim()
        });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: admin._id },
            process.env.JWT_SECRET!,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Login Successful",
            token,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Login Failed"
        });
    }
};
