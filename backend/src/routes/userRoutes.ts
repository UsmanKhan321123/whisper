import { Router } from "express";
import {protectRoute} from "../middleware/auth"
import {getUser} from "../controllers/userControllers"

let router = Router()

router.get("/",protectRoute, getUser)

export default router