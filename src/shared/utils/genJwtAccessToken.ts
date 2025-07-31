import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import { env } from "../../config/env";

export const genJwtAccessToken = (payload: JwtPayload) => {
    const token = jwt.sign(
        payload,
        env.JWT_ACCESS_SECRET,
        { expiresIn: env.JWT_ACCESS_EXPIRY } as SignOptions
    );

    return token;
};

export default genJwtAccessToken;