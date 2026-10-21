import { Router } from "express";
import { getCards } from "../controllers/cards.js";
import { createCard } from "../controllers/cards.js";
import { deleteCard, likeCard, dislikeCard} from "../controllers/cards.js";


const cardsRouter = Router();

cardsRouter.get("/", getCards)
cardsRouter.post("/", createCard)
cardsRouter.put("/:id/likes", likeCard)
cardsRouter.delete("/:id/likes", dislikeCard)
cardsRouter.delete("/:id", deleteCard)

export {cardsRouter}
