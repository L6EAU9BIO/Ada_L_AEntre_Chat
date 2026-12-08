import { Router } from "express"
import * as authController from "../controllers/authController.js"
import { verifyToken } from "../middlewares/verifyToken.js"
import { limiteConnexion } from "../middlewares/limiteConnexion.js"

const routerAuth = Router()

routerAuth.post("/inscription", authController.inscription)
routerAuth.post("/connexion",limiteConnexion, authController.connexion)
routerAuth.post("/deconnexion", authController.deconnexion)
routerAuth.get("/moi",verifyToken, authController.moi)

export default routerAuth;