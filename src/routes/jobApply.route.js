import { Router } from "express";
import { createJobProfileValidator, createJobValidator } from "../validators/jobUser.validator.js";
import { registerJobProfile, createJob } from "../controllers/jobApply.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js"
import { validationRequest } from "../middleware/validateRequest.middleware.js";
import { upload, uploadFiles, listFiles, readFile, deleteFile } from "../utils/Cloudflare.js";

const app = Router()

app.post("/register", verifyJWT, createJobProfileValidator, validationRequest, registerJobProfile)
app.post("/resumes", verifyJWT, upload.array("content", 5), uploadFiles)
app.get("/resumes", verifyJWT, listFiles)
app.get("/resumes/:id", verifyJWT, readFile)
app.delete("/resumes/:id", verifyJWT, deleteFile)
app.post("/", verifyJWT, createJobValidator, validationRequest, createJob)
// app.get("/")
// app.get("/:id")
// app.patch("/:id")
// app.post("/:jobId/match")
// app.post("/:jobId/recommend-resume")
// app.post("/:jobId/matches")
// app.post("/applications")
// app.post("/applications/:id")
// app.patch("/applications/:id/status")
// app.post("/applications/:id/cover-letter")
// app.post("/applications/:id/questions/answer")
// app.patch("/applications/:id/documents/:docId")
// app.get("/analytics/summary")

export default app;