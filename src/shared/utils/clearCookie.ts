import { Response } from "express";
import { env } from "../../config/env";

const clearCookie = (res: Response, key: string) => {
    if (key) {
        res.clearCookie(key, {
            httpOnly: true,
            secure: env.NODE_ENV === "production",
            sameSite: env.NODE_ENV === "production" ? "none" : "lax",
            path: "/",
        });
    }
};

export default clearCookie;