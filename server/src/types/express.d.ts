import { IUser } from "./user.types";
import express from "express";
declare global {
  namespace Express {
    interface Request {
      user?: IUser | null;
    }
  }
}
