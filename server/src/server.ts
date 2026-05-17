import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { connectDb } from "./config/db";
const port = Number(process.env.PORT ?? 5000);
async function start() {
  await connectDb();
  app.listen(port, () => {
    console.log(
      `[${new Date().toISOString()}] INFO Server listening on port ${port}`,
    );
  });
}
start().catch((err) => {
  console.error(
    `[${new Date().toISOString()}] ERROR Failed to start server`,
    err,
  );
  process.exit(1);
});
