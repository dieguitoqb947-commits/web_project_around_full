import { Router } from "express";
import { getCards } from "../controllers/cards.js";
import { createCard } from "../controllers/cards.js";
import { deleteCard, likeCard, dislikeCard} from "../controllers/cards.js";
import { auth } from "../middleware/auth.js";


const cardsRouter = Router();

cardsRouter.get("/", auth, getCards)
cardsRouter.post("/", auth, createCard)
cardsRouter.put("/:id/likes", auth, likeCard)
cardsRouter.delete("/:id/likes", auth, dislikeCard)
cardsRouter.delete("/:id", auth, deleteCard)

export {cardsRouter}
