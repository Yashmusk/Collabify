import express from "express";
import User from "./User.js";
import Group from "./Group.js";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import Message from "./Message.js";
import Conversation from "./Conversation.js";
import ChatReadStatus from "./ChatReadStatus.js";
const router = express.Router();

// GOOGLE OAUTH
const GOOGLE_CLIENT_ID =
  "742153767364-3e3qrs0uao6bofuk0ap8pf2psne88v2l.apps.googleusercontent.com";

const client = new OAuth2Client(GOOGLE_CLIENT_ID);

// JWT SECRET
const JWT_SECRET = "collabify_secret_123";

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

// TEST ROUTE
// router.get("/", (req, res) => res.send("Welcome to Collabify Backend"));

/* ------------ REGISTER ------------ */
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
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ------------ LOGIN ------------ */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (!existingUser)
      return res.status(400).json({ message: "User does not exist" });

    if (existingUser.password !== password)
      return res.status(400).json({ message: "Incorrect password" });

    res.json({ message: "Login successful", user: existingUser });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- GET MISSED MESSAGE COUNT --------
router.get("/messages/missed", async (req, res) => {
  try {
    const { chatId, chatType, userId } = req.query;

    if (!chatId || !chatType || !userId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // 1️⃣ Find or create read status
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
      });
    }

    // 2️⃣ Build message query based on chat type
    let messageQuery = {
      createdAt: { $gt: readStatus.lastSeenAt },
    };

    if (chatType === "group") {
      messageQuery.groupId = chatId;
    } else {
      messageQuery.conversationId = chatId;
    }

    const missedCount = await Message.countDocuments(messageQuery);

    res.json({ missedCount });
  } catch (err) {
    console.error("❌ MISSED COUNT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- MARK CHAT AS SEEN --------
router.post("/messages/mark-seen", async (req, res) => {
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
    console.error("❌ MARK SEEN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ------------ GOOGLE LOGIN ------------ */
router.post("/google-login", async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email;
    const name = payload.name;
    const picture = payload.picture;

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

    res.json({
      message: "Google Login Successful",
      user,
      token: appToken,
    });
  } catch (err) {
    console.error("GOOGLE LOGIN ERROR:", err);
    res.status(500).json({ message: "Google Login Failed" });
  }
});

// ---------------- FETCH DM MESSAGES ----------------
router.get("/dm-messages/:conversationId/:userId", async (req, res) => {
  try {
    const { conversationId, userId } = req.params;

    // 1️⃣ Check conversation exists
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    // 2️⃣ SECURITY: allow only members
    const isMember = conversation.members.some(
      (id) => id.toString() === userId
    );

    if (!isMember) {
      return res.status(403).json({ message: "Access denied" });
    }

    // 3️⃣ Fetch messages
    const messages = await Message.find({
      conversationId,
    })
      .populate("senderId", "email")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error("❌ FETCH DM ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ------------ GROUPS LIST ------------ */
router.get("/groups", async (req, res) => {
  try {
    const groups = await Group.find().populate("members", "email name");
    res.json(groups);
  } catch (err) {
    console.error("GROUP ERROR:", err);
    res.status(500).json({ message: "Error fetching groups" });
  }
});

/* ------------ USERS LIST ------------ */
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({}, "email name picture");
    res.json(users);
  } catch (err) {
    console.error("USERS ERROR:", err);
    res.status(500).json({ message: "Error fetching users" });
  }
});

router.post("/join-group", async (req, res) => {
  console.log("JOIN GROUP BODY:", req.body);

  try {
    const { userId, groupId } = req.body;
    console.log("UserId:", userId, "GroupId:", groupId);

    if (!userId || !groupId) {
      console.log("❌ Missing fields");
      return res.status(400).json({ message: "Missing userId or groupId" });
    }

    // 1️⃣ Check if user exists
    const user = await User.findById(userId);
    console.log("Found User:", user);

    if (!user) {
      console.log("❌ User not found");
      return res.status(400).json({ message: "User not found" });
    }

    // 2️⃣ Check if group exists
    const group = await Group.findById(groupId);
    console.log("Found Group:", group);

    if (!group) {
      console.log("❌ Group not found");
      return res.status(400).json({ message: "Group not found" });
    }

    // 3️⃣ FIX: Compare ObjectId properly
    const alreadyMember = group.members.some(
      (id) => id.toString() === userId.toString()
    );

    if (alreadyMember) {
      console.log("❌ User already a member");
      return res.status(400).json({ message: "Already joined group" });
    }

    // 4️⃣ Add user to group
    group.members.push(userId);
    await group.save();

    console.log("✔ Joined successfully:", group);

    res.json({ message: "Joined group", group });
  } catch (err) {
    console.error("JOIN GROUP ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/group-msg", async (req, res) => {
  console.log("📩 SAVE MESSAGE BODY:", req.body);

  try {
    const { groupId, senderId, text } = req.body;

    if (!groupId || !senderId || !text) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const message = new Message({
      groupId,
      senderId,
      text,
    });

    await message.save();

    console.log("✅ MESSAGE SAVED:", message);

    res.json({ message: "Message saved", data: message });
  } catch (err) {
    console.error("❌ SAVE MESSAGE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- GET OR CREATE DM CONVERSATION --------
router.post("/dm-conversation", async (req, res) => {
  const { user1, user2 } = req.body;

  if (!user1 || !user2) {
    return res.status(400).json({ message: "Missing users" });
  }

  const conversation = await getOrCreateConversation(user1, user2);
  res.json(conversation);
});

router.post("/dm-msg", async (req, res) => {
  const { senderId, receiverId, text } = req.body;

  if (!senderId || !receiverId || !text) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const conversation = await getOrCreateConversation(senderId, receiverId);

  const message = new Message({
    senderId,
    conversationId: conversation._id,
    text,
  });

  await message.save();

  res.json({
    message: "DM message saved",
    conversationId: conversation._id,
    data: message,
  });
});

router.get("/group-msg/:groupId", async (req, res) => {
  try {
    const messages = await Message.find({
      groupId: req.params.groupId,
    })
      .populate("senderId", "email")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    console.error("FETCH MESSAGE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
