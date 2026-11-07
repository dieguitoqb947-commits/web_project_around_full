import type {Request, Response} from "express"
import Card from "../models/card.js"
import mongoose from "mongoose"



export const getCards = async (req: Request, res: Response) => {
  const userId = req.user?.userId;

if (!userId) {
  throw Object.assign(
    new Error("No se encontró el usuario autenticado"),
    { statusCode: 401 }
  );
}

  const cards = await Card.find({ owner: userId }).sort({ createdAt: -1 });

  const cardWithIsLiked = cards.map((card) => ({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
  }));

  res.status(200).json({
    success: true,
    data: cardWithIsLiked,
    error: null,
  });
};

export const createCard = async (req: Request, res: Response) => {
    const userId = req.user?.userId
    const {name, link, } = req.body as {name: string, link: string}

    if(!userId){
        throw Object.assign(new Error("Falta eL ID del usuario"), {statusCode: 401})
    }
    const card = await Card.create({name, link, owner: userId})
    res.status(201).json({success: true, data: card, error: null})
}

export const deleteCard = async (req: Request, res: Response) => {

    const userId = req.user?.userId;

    if (!userId) {
  throw Object.assign(
    new Error("No se encontró el usuario autenticado"),
    { statusCode: 401 }
  );
}
    const card = await Card.findById(req.params.id)


  if (!card) {
    throw Object.assign(
      new Error("La tarjeta no existe"),
      { statusCode: 404 }
    );
  }

    if (card.owner.toString() !== userId) {
    throw Object.assign(
      new Error("No tienes permiso para eliminar esta tarjeta"),
      { statusCode: 403 }
    );
  }

  await card.deleteOne();



    res.status(200).json({success: true, data: card, error: null})

}

export const likeCard = async (req: Request, res: Response) => {
    const userId = req.user?.userId;

    if (!userId) {
        throw Object.assign(
            new Error("No se encontró el usuario autenticado"),
            { statusCode: 401 }
        );
    }

    const card = await Card.findById(req.params.id);

    if (!card) {
        throw Object.assign(
            new Error("La tarjeta no existe con ese ID"),
            { statusCode: 404 }
        );
    }

    if (card.owner.toString() !== userId) {
        throw Object.assign(
            new Error("No tienes permiso para modificar los likes de esta tarjeta"),
            { statusCode: 403 }
        );
    }

    card.likes.push(new mongoose.Types.ObjectId(userId));
    await card.save();

    const cardWithIsLiked = {
        ...card.toObject(),
        isLiked: card.likes.some((id) => id.toString() === userId),
    };

    res.status(200).json({success: true, data: cardWithIsLiked, error: null})
}

export const dislikeCard = async (req: Request, res: Response) => {
    const userId = req.user?.userId;

    if (!userId) {
        throw Object.assign(
            new Error("No se encontró el usuario autenticado"),
            { statusCode: 401 }
        );
    }

    const card = await Card.findById(req.params.id);

    if (!card) {
        throw Object.assign(
            new Error("La tarjeta no existe"),
            { statusCode: 404 }
        );
    }

    if (card.owner.toString() !== userId) {
        throw Object.assign(
            new Error("No tienes permiso para modificar los likes de esta tarjeta"),
            { statusCode: 403 }
        );
    }

    card.likes = card.likes.filter((id) => id.toString() !== userId);
    await card.save();

    const cardWithIsLiked = {
        ...card.toObject(),
        isLiked: card.likes.some((id) => id.toString() === userId),
    };

    res.status(200).json({success: true, data: cardWithIsLiked, error: null})
}
