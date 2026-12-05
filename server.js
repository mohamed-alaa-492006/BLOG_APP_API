import "dotenv/config";
import { init } from "./src/modules/index.routes.js";
import express from "express";
import { DBconnection } from "./database/DBconnection.js";
const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;

// run database
DBconnection();

app.use("/uploads", express.static("uploads"));
// run paths
init(app);
app.listen(port, () => console.log(`Personal_Blog RUN on port ${port}!`));
