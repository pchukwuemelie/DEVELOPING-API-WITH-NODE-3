import {Request, Response} from "express";
import bcrypt from "bcryptjs";

import User from "../models/User";
import {generateToken} from "../utils/jwt";

export const register = async (
    req: Request,
    res: Response
) => {
    const {name, email, password} = req.body;

    const existingUser = await User.findOne({ email });

    if  (existingUser) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    const token = generateToken({
        userId: user.id,
        email: user.email,
    })

    return res.status(201).json({
        token,
    });
};