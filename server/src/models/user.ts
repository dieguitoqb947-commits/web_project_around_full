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
    maxlength: 30
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30
  },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator: isValidAvatarUrl,
      message: "El avatar debe ser un enlace URL válido"
    }
  }
});

const User = mongoose.model("Users", userSchema)
export default User
