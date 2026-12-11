import path from "path"
import { fileURLToPath } from "node:url";
import bodyParser from "body-parser";
import cors from "cors"
import express from "express";
import errorMiddleware from "./src/middleware/error.middleware.js";
import authRoutes from './src/routes/auth.route.js'
import userRoutes from "./src/routes/user.router.js";
import passVaultRoutes from "./src/routes/passVault.route.js"
import jobApplyRoutes from "./src/routes/jobApply.route.js"
import noteRoutes from "./src/routes/notes.route.js"
import todoRoutes from "./src/routes/todo.route.js"

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename)

app.use(express.json())
app.use(cors())
app.use(bodyParser.json())

app.get("/", (req, res)=>{
    res.sendFile(path.join(__dirname, "public", "index.html"))
})

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({status: "Ok"})
})
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/users", userRoutes)
app.use("/api/v1/pass-vault", passVaultRoutes)
app.use("/api/v1/job", jobApplyRoutes)
app.use("/api/v1/notes", noteRoutes)
app.use("/api/v1/todo", todoRoutes)

app.use(errorMiddleware);

export default app;