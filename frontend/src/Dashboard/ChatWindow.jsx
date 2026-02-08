import { Box, Typography, TextField, Button } from "@mui/material";
import { useEffect, useState } from "react";
import socket from "../socket";
import axios from "axios";

const ChatWindow = ({ selectedChat }) => {
  const currentUserEmail = localStorage.getItem("userEmail");
  const currentUserId = localStorage.getItem("userId");

  const [conversationId, setConversationId] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [missedCount, setMissedCount] = useState(0);
  const [dividerIndex, setDividerIndex] = useState(null);

  /* =========================
     LOAD CHAT
     ========================= */
  useEffect(() => {
    if (!selectedChat?._id) return;

    setMessages([]);
    setConversationId(null);
    setMissedCount(0);
    setDividerIndex(null);

    const loadChat = async () => {
      try {
        if (selectedChat.type === "group") {
          socket.emit("join_chat", selectedChat._id);
          const res = await axios.get(
            `http://localhost:5000/api/auth/group-msg/${selectedChat._id}`
          );

          setMessages(
            res.data.map((msg) => ({
              _id: msg._id,
              chatId: msg.groupId,
              sender: msg.senderId?.email,
              text: msg.text,
            }))
          );
        }

        if (selectedChat.type === "dm") {
          const convRes = await axios.post(
            "http://localhost:5000/api/auth/dm-conversation",
            {
              user1: currentUserId,
              user2: selectedChat._id,
            }
          );

          const convId = convRes.data._id;
          setConversationId(convId);
          socket.emit("join_chat", convId);

          const msgRes = await axios.get(
            `http://localhost:5000/api/auth/dm-messages/${convId}/${currentUserId}`
          );

          setMessages(
            msgRes.data.map((msg) => ({
              _id: msg._id,
              chatId: msg.conversationId,
              sender: msg.senderId?.email,
              text: msg.text,
            }))
          );
        }
      } catch (err) {
        console.error("Load chat error:", err);
      }
    };

    loadChat();
  }, [selectedChat?._id]);

  /* =========================
     FETCH MISSED COUNT
     ========================= */
  useEffect(() => {
    if (!selectedChat?._id) return;

    if (selectedChat.type === "dm" && !conversationId) return;

    const fetchMissed = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/auth/messages/missed",
        {
          params: {
            chatId:
              selectedChat.type === "group"
                ? selectedChat._id
                : conversationId,
            chatType: selectedChat.type,
            userId: currentUserId,
          },
        }
      );

      setMissedCount(res.data.missedCount);
    };

    fetchMissed();
  }, [selectedChat?._id, conversationId]);

  /* =========================
     CALCULATE DIVIDER (THE FIX)
     ========================= */
  useEffect(() => {
    if (messages.length === 0) return;
    if (missedCount === 0) return;

    const index = messages.length - missedCount;
    setDividerIndex(index > 0 ? index : 0);
  }, [messages.length, missedCount]);

  /* =========================
     SOCKET RECEIVE
     ========================= */
  useEffect(() => {
    const handler = (data) => {
      if (
        data.chatId === selectedChat?._id ||
        data.chatId === conversationId
      ) {
        setMessages((prev) => [...prev, data]);
      }
    };

    socket.on("receive_message", handler);
    return () => socket.off("receive_message", handler);
  }, [selectedChat?._id, conversationId]);

  /* =========================
     SEND MESSAGE
     ========================= */
  const sendMessage = async () => {
    if (!message.trim()) return;

    if (selectedChat.type === "group") {
      await axios.post("http://localhost:5000/api/auth/group-msg", {
        groupId: selectedChat._id,
        senderId: currentUserId,
        text: message,
      });

      socket.emit("send_message", {
        chatId: selectedChat._id,
        sender: currentUserEmail,
        text: message,
      });
    }

    if (selectedChat.type === "dm") {
      await axios.post("http://localhost:5000/api/auth/dm-msg", {
        senderId: currentUserId,
        receiverId: selectedChat._id,
        text: message,
      });

      socket.emit("send_message", {
        chatId: conversationId,
        sender: currentUserEmail,
        text: message,
      });
    }

    setMessage("");
  };

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ borderBottom: "1px solid #ddd", p: 2 }}>
        <Typography variant="h6">{selectedChat?.name}</Typography>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: "auto", p: 2 }}>
        {messages.map((msg, i) => (
          <Box key={msg._id || i} sx={{ mb: 1 }}>
            {i === dividerIndex && missedCount > 0 && (
              <Box
                sx={{
                  backgroundColor: "#EEF3FF",
                  p: 1,
                  borderRadius: 1,
                  textAlign: "center",
                  mb: 2,
                }}
              >
                🧠 You missed <b>{missedCount}</b> messages
              </Box>
            )}

            <Typography fontWeight={600}>
              {msg.sender === currentUserEmail ? "You" : msg.sender}
            </Typography>
            <Typography>{msg.text}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: "flex", p: 2 }}>
        <TextField
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <Button onClick={sendMessage} sx={{ ml: 1 }} variant="contained">
          Send
        </Button>
      </Box>
    </Box>
  );
};

export default ChatWindow;
