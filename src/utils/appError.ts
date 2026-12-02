// class Error {
//     name: string;
//     message: string;
//     stack: string;

//     constructor(message: string) {
//         this.name = "Error";
//         this.message = message;
//         this.stack = "Error stack trace...";
//     }
// }

class AppError extends Error {
    constructor(
        public statusCode: number,
        message: string
    ){
        super(message)
        this.name = "AppError"
    }
}

export default AppError;