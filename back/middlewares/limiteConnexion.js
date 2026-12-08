import { rateLimit } from "express-rate-limit"

//Limite les tentatives de connexion pour bloquer le brute force (0WASP A07)
export const limiteConnexion = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {message: "Trop de tentatives de connexion, réesssayez dans 15 minutes"},
});