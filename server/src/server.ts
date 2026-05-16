import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { connectDb } from "./config/db";
const port = Number(process.env.PORT ?? 5000);
async function start() {
  await connectDb();
  app.listen(port, () => {});
}
start().catch((err) => {
  console.error(err);
  process.exit(1);
});
