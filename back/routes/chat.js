import { Router } from "express"
import * as chatController from "../controllers/chatController.js"
import { verifyToken } from "../middlewares/verifyToken.js"


const routerChat = Router()

routerChat.get("/", chatController.getChat)
routerChat.get("/:id", chatController.getChatById)
routerChat.post("/", chatController.creatChat)
routerChat.put("/:id", chatController.updateChat)
routerChat.delete("/:id", chatController.deleteChat)

routerChat.get("/:id/rencontres", chatController.getRencontres)
routerChat.post("/:id/rencontres", verifyToken, chatController.creatRencontres)


export default routerChat