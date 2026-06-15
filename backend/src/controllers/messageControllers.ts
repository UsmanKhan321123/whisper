import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../middleware/auth";
import { Message } from "../models/Message";
import { Chat } from "../models/Chat";

export async function getMessages(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    let userId = req.userId;
    let chatId = req.params.chatId;

    let chat = await Chat.find({ _id: chatId, particpants: userId });
    if (!chat) return res.status(404).json({ message: "Chat not found" });
    let messages = await Message.find({ chat: chatId }).populate("sender", "name email avatar").sort({createdAt:1});
    res.status(200).json(messages);
  } catch (error) {
    res.status(500);
    next(error);
  } 
}
