import { Response } from "express";

const sendResponse = (res: Response, success: boolean, statusCode: number, message: string, data?: any)=>{
    
    res.status(statusCode).json({
        success: success,
        message: message,
        data: data,
    })
}

export default sendResponse;