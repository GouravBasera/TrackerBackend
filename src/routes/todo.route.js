import { Router } from "express";
import { verifyJWT } from "../middleware/auth.middleware.js"
import { createTodoValidator, updateTodoValidator } from "../validators/notes.validator.js";
import {validationRequest} from "../middleware/validateRequest.middleware.js";
import { createTodo, deleteTodo, updateTodo } from "../controllers/todo.controller.js";

const app = Router()

app.get("/create-todo", verifyJWT, createTodoValidator, validationRequest, createTodo)
app.get("/update-todo",  verifyJWT, updateTodoValidator, validationRequest, updateTodo)
app.get("/delete-todo",  verifyJWT, deleteTodo)

export default app