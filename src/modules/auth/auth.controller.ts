import { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

// signup
const signup = async(req: Request, res: Response)=>{
    const result = await authService.signup(req.body);

    return sendResponse(res, true, 201, 'User registered successfully', result)
}

// login
const login = async(req: Request, res: Response)=>{
    const result = await authService.login(req.body);

    return sendResponse(res, true, 200, 'Login Successful', result)
}

export const authController = { signup, login }