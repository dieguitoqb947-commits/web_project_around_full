import {Router}  from "express"
import {getUsers, getUserById, getCurrentUser, updateUser, updateAvatar} from "../controllers/users.js"
import { auth } from "../middleware/auth.js"


const usersRouter =  Router()

usersRouter.get("/", auth, getUsers)
usersRouter.get("/me", auth, getCurrentUser)
usersRouter.patch("/me", auth, updateUser)
usersRouter.patch("/me/avatar", auth, updateAvatar)
usersRouter.get("/:id", auth, getUserById)

export {usersRouter}


