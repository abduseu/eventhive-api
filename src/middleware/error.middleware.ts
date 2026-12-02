import { ErrorRequestHandler, NextFunction, Request, Response } from "express";
import AppError from "../utils/appError";
import sendResponse from "../utils/sendResponse";

const errorMiddleware: ErrorRequestHandler =(error: any, req: Request, res: Response, next: NextFunction)=>{

    // custom error
    if(error instanceof AppError){
        return sendResponse(res, false, error.statusCode, error.message)
    }

    // unexpected error
    console.error(error)
    return sendResponse(res, false, 500, 'Internal Server Error')
}

export default errorMiddleware;