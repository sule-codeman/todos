import mongoose from "mongoose";

import bcrypt from "bcryptjs";

import { SignJWT } from "jose";

const todoSchema = new mongoose.Schema({
  task: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
    select: false,
  },
  todos: [todoSchema],
});

userSchema.statics.hashPassword = async function (password) {
  const salt = Number(process.env.BCRYPT_SALT_ROUNDS);
  return await bcrypt.hash(password, salt);
};

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.signToken = async function () {
  const { SECRET_KEY, TOKEN_EXPIRY } = process.env;

  const secret = new TextEncoder().encode(SECRET_KEY);

  const token = await new SignJWT({ id: this._id.toString() }).setProtectedHeader({ alg: "HS256" }).setExpirationTime(TOKEN_EXPIRY).sign(secret);

  return token;
};

const userModel = mongoose.models.users || mongoose.model("users", userSchema);

export default userModel;
