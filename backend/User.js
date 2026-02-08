import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: String,
  password: { type: String, default: null },
  name: String,
  picture: String,
  authType: { type: String, default: "manual" }, // manual or google
});

const User = mongoose.model("User", userSchema);

export default User;
