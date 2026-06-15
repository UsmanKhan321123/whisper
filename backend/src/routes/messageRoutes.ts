import { Router } from "express";
import { protectRoute } from "../middleware/auth";
import { getMessages } from "../controllers/messageControllers";
let router = Router()

router.get("/chat/:chatId",protectRoute, getMessages)

export default router