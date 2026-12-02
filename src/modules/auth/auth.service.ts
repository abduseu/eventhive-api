import { ILogin, ISignup } from "./auth.interface";

// signup
const signup = async (payload: ISignup) => {
    return payload
};



// login
const login = async (payload: ILogin) => {
    return payload
};


export const authService = { signup, login }
