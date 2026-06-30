import express from "express";
import { databaseConnect } from "./src/database/db.js";
import { seedTags } from "./src/seeds/seedTags.js";
import transactionsRouter from "./src/router/transactions.routes.js";
import tagsRouter from "./src/router/tags.routes.js";
import "dotenv/config"; 

const app = express();
const port = process.env.PORT;

app.use(express.json());

//routes
app.use("/transactions", transactionsRouter);
app.use("/tags", tagsRouter);

//server start
async function serverStart(port) {
  const server = app.listen(port, () => {
    console.log(`success to connect port ${port}`);
  });

  server.on("error", (error) => {
    console.log(`error to connect port ${port}`, error);
  });
}


async function bootstrap(port) {
  await databaseConnect();
  await seedTags();
  await serverStart(port);
}

bootstrap(port);
