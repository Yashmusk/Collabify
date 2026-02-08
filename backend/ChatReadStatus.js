import mongoose from "mongoose";

const ChatReadStatusSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    chatId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true, // groupId OR conversationId
    },

    chatType: {
      type: String,
      enum: ["group", "dm"],
      required: true,
    },

    lastSeenAt: {
      type: Date,
      default: new Date(0),
    },
  },
  { timestamps: true }
);

// 🚀 Prevent duplicates
ChatReadStatusSchema.index(
  { userId: 1, chatId: 1, chatType: 1 },
  { unique: true }
);

const ChatReadStatus = mongoose.model(
  "ChatReadStatus",
  ChatReadStatusSchema
);

export default ChatReadStatus;
