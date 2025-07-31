import { AppError } from "../../../shared/utils";

export interface ILoginWithCredentialsInput {
  email: string;
  password: string;
}

export const loginWithCredentialsValidation = (body: any): ILoginWithCredentialsInput => {
  if (!body || typeof body !== "object") {
    throw new AppError(400, "Request body is required");
  };
  
  const { email, password } = body;

  if (!email || typeof email !== "string" || !email.includes("@")) {
    throw new AppError(400, "A valid email is required");
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters");
  }

  // Sanitize
  return {
    email: email.trim().toLowerCase(),
    password: password.trim()
  };
};