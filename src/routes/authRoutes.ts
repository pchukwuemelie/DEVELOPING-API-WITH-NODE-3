import express from "express";

import { register, login } from "../controllers/authController";

import { validateBody } from "../middleware/validate";
import { validateRegister, validateLogin } from "../validators/authValidator";

const router = express.Router();

router.post(
    "/register",
    validateBody(validateRegister),
    register
);

router.post(
    "/login",
    validateBody(validateLogin),
    login   
);

export default router;