import { AppError } from "../../../shared/utils";

export interface IRegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export const registerUserValidation = (body: any): IRegisterUserInput => {
  if (!body || typeof body !== "object") {
    throw new AppError(400, "Request body is required");
  }

  const { name, email, password } = body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    throw new AppError(400, "A valid name is required");
  }

  if (!email || typeof email !== "string" || !email.includes("@")) {
    throw new AppError(400, "A valid email is required");
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters");
  }

  return {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: password.trim()
  };
};