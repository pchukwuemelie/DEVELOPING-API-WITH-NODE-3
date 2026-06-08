import { Request, Response } from "express";
import bcrypt from "bcryptjs";

import User from "../models/User";
import { generateToken } from "../utils/jwt";

export const login = async (
    req: Request,
    res: Response
) => {
    const { email, password } = req.body;

    const user = await User.findOne({
        email,
    });

    if (!user) {
        return res.status(404).json({
            message: "Invalid credentials"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = generateToken({
        userId: user.id,
        email: user.email,
    });

    return res.status(200).json({
        token,
    });
};