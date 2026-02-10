import express from "express";
import User from "./User.js";
import Group from "./Group.js";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import Message from "./Message.js";
import Conversation from "./Conversation.js";
import ChatReadStatus from "./ChatReadStatus.js";

const router = express.Router();

/* =========================
   CONFIG
   ========================= */
const GOOGLE_CLIENT_ID =
  "742153767364-3e3qrs0uao6bofuk0ap8pf2psne88v2l.apps.googleusercontent.com";

const client = new OAuth2Client(GOOGLE_CLIENT_ID);
const JWT_SECRET = "collabify_secret_123";

/* =========================
   HELPERS
   ========================= */
const getOrCreateConversation = async (user1, user2) => {
  let conversation = await Conversation.findOne({
    members: { $all: [user1, user2] },
  });

  if (!conversation) {
    conversation = await Conversation.create({
      members: [user1, user2],
    });
  }

  return conversation;
};

/* =========================
   AUTH
   ========================= */
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const newUser = new User({ email, password });
    await newUser.save();

    res.json({ message: "User registered", user: newUser });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "User does not exist" });

    if (user.password !== password)
      return res.status(400).json({ message: "Incorrect password" });

    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   UNREAD / READ LOGIC
   ========================= */

// 🔥 GET MISSED MESSAGE COUNT (CORRECT)
router.get("/messages/missed", async (req, res) => {
  try {
    const { chatId, chatType, userId } = req.query;

    if (!chatId || !chatType || !userId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    let readStatus = await ChatReadStatus.findOne({
      userId,
      chatId,
      chatType,
    });

    if (!readStatus) {
      readStatus = await ChatReadStatus.create({
        userId,
        chatId,
        chatType,
        lastSeenAt: new Date(0),
      });
    }

    const query = {
      createdAt: { $gt: readStatus.lastSeenAt },
      senderId: { $ne: userId }, // ✅ sender never gets unread
    };

    if (chatType === "group") {
      query.groupId = chatId;
    } else {
      query.conversationId = chatId;
    }

   const missedCount = await Message.countDocuments({
  createdAt: { $gt: readStatus.lastSeenAt },
  senderId: { $ne: userId },
  conversationId: chatId,
});

    res.json({ missedCount });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 🔥 MARK CHAT AS READ
router.post("/messages/mark-read", async (req, res) => {
  try {
    const { chatId, chatType, userId } = req.body;

    if (!chatId || !chatType || !userId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    await ChatReadStatus.findOneAndUpdate(
      { userId, chatId, chatType },
      { lastSeenAt: new Date() },
      { upsert: true }
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GOOGLE LOGIN
   ========================= */
router.post("/google-login", async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const { email, name, picture } = ticket.getPayload();

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        email,
        name,
        picture,
        password: null,
        authType: "google",
      });
      await user.save();
    }

    const appToken = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ user, token: appToken });
  } catch (err) {
    res.status(500).json({ message: "Google login failed" });
  }
});

/* =========================
   DM MESSAGES
   ========================= */
router.get("/dm-messages/:conversationId/:userId", async (req, res) => {
  try {
    const { conversationId, userId } = req.params;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation)
      return res.status(404).json({ message: "Conversation not found" });

    if (!conversation.members.some((id) => id.toString() === userId)) {
      return res.status(403).json({ message: "Access denied" });
    }

    const messages = await Message.find({ conversationId })
      .populate("senderId", "email")
      .sort({ createdAt: 1 });

    // 🔥 mark read on open
    await ChatReadStatus.findOneAndUpdate(
      { userId, chatId: conversationId, chatType: "dm" },
      { lastSeenAt: new Date() },
      { upsert: true }
    );

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GROUPS
   ========================= */
router.get("/groups", async (req, res) => {
  const groups = await Group.find().populate("members", "email name");
  res.json(groups);
});

router.post("/join-group", async (req, res) => {
  const { userId, groupId } = req.body;

  const group = await Group.findById(groupId);
  if (!group) return res.status(400).json({ message: "Group not found" });

  if (group.members.some((id) => id.toString() === userId)) {
    return res.status(400).json({ message: "Already joined" });
  }

  group.members.push(userId);
  await group.save();

  res.json({ message: "Joined group", group });
});

router.post("/group-msg", async (req, res) => {
  const { groupId, senderId, text } = req.body;

  const message = await Message.create({ groupId, senderId, text });
  res.json({ message: "Saved", data: message });
});

router.get("/group-msg/:groupId", async (req, res) => {
  const messages = await Message.find({ groupId: req.params.groupId })
    .populate("senderId", "email")
    .sort({ createdAt: 1 });

  res.json(messages);
});

/* =========================
   DM SEND
   ========================= */
router.post("/dm-conversation", async (req, res) => {
  const { user1, user2 } = req.body;
  const conversation = await getOrCreateConversation(user1, user2);
  res.json(conversation);
});

router.post("/dm-msg", async (req, res) => {
  const { senderId, receiverId, text } = req.body;

  const conversation = await getOrCreateConversation(senderId, receiverId);
  const message = await Message.create({
    senderId,
    conversationId: conversation._id,
    text,
  });

  res.json({ message: "DM sent", data: message });
});

/* ========================= */
export default router;
