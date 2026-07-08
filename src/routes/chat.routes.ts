import { Router } from "express";
import { chatReply } from "../controller/chat.controller.js";

const router = Router();

router.post('/chat' , chatReply)

export default router