import { Response } from "express";
import { env } from "../../config/env";

const setCookie = (res: Response, key: string, value: string) => {
    if (key && value) {
        res.cookie(`${key}`, value, { 
            httpOnly: true, 
            secure: env.NODE_ENV === "production",
            sameSite: env.NODE_ENV === "production" ? "none" : "lax",
            path: "/"
        });
    };
};

export default setCookie;