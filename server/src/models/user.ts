import mongoose from "mongoose";

const avatarUrlRegex = /^https?:\/\/(?:www\.)?[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+(?:\/[a-z\d._~:/?%#[\]@!$&'()*+,;=-]*)?$/i;

function isValidAvatarUrl(url: string): boolean {
  return avatarUrlRegex.test(url);
}

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    default: "Jacques Cousteau"
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
    default:  "Explorador"
  },
  avatar: {
    default: "https://practicum-content.s3.us-west-1.amazonaws.com/web-lat/avatar.jpg",
    type: String,
    required: true,
    validate: {
      validator: isValidAvatarUrl,
      message: "El avatar debe ser un enlace URL válido"
    }
  },

  email:{
      type: String,
      required: true,
      unique: true
    },
  password: {
      type: String,
      required: true
    }
});

const User = mongoose.model("Users", userSchema)
export default User
