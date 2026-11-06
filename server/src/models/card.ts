import mongoose from "mongoose";

const cardUrlRegex = /^https?:\/\/(?:www\.)?[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+(?:\/[a-z\d._~:/?%#[\]@!$&'()*+,;=-]*)?$/i;

function isValidCardUrl(url: string): boolean {
  return cardUrlRegex.test(url);
}

const cardSchema = new mongoose.Schema({

    name: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 30,

    },
    link: {
      type: String,
      required: true,
      validate: {
          validator: isValidCardUrl,
          message: "El link debe ser un enlace URL válido"
      }

    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User"
    },
    likes: {
      type: ([mongoose.Schema.Types.ObjectId]),
      ref: "User",
      default: []
    },
    createdAt: {
      type: Date,
      default: Date.now
    },




})


const Card =  mongoose.model("Card", cardSchema)
export default Card
