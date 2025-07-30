import express from "express";
import { globalErrorHandler } from "./shared/middlewares";

const app = express();

app.use(globalErrorHandler);

export default app;