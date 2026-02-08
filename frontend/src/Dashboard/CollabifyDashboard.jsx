import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography, TextField, Button, Divider } from "@mui/material";
import ChatWindow from "./ChatWindow";

export default function CollabifyDashboard() {
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const currentUserId = localStorage.getItem("userId");

  useEffect(() => {
    fetchGroups();
    fetchUsers();
  }, []);

  const fetchGroups = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/groups");
    setGroups(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/users");
    setUsers(res.data);
  };

  const joinGroup = async (groupId) => {
    try {
      await axios.post("http://localhost:5000/api/auth/join-group", {
        userId: currentUserId,
        groupId,
      });
      fetchGroups();
    } catch (err) {
      // ignore "already member"
    }
  };
const filteredGroups = groups.filter((group) =>
  group.name.toLowerCase().includes(searchTerm.toLowerCase())
);

const filteredUsers = users.filter(
  (user) =>
    user._id !== currentUserId &&
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <Box sx={{ display: "flex", height: "auto" }}>
      {/* LEFT SIDEBAR */}
      <Box sx={{ width: 260, backgroundColor: "#1A1D21", color: "white", p: 2 ,height:"auto",cursor:"pointer"}}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Collabify
        </Typography>

       <TextField
  placeholder="Search groups or DMs..."
  size="small"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  sx={{ backgroundColor: "white", borderRadius: 1, mb: 3 }}
/>

        <Typography sx={{ opacity: 0.7, mb: 1 }}>GROUPS</Typography>

        {filteredGroups.map((group) => (
          <Box
            key={group._id}
            sx={{ p: 1, borderRadius: 1, "&:hover": { backgroundColor: "#4A4D52" } }}
            onClick={() =>
              setSelectedChat({
                type: "group",
                _id: group._id,          
                name: group.name,
                members: group.members,
              })
            }
          >
            <Typography>{group.name}</Typography>

            {!group.members.includes(currentUserId) && (
              <Button
                size="small"
                sx={{ color: "white" }}
                onClick={(e) => {
                  e.stopPropagation();
                  joinGroup(group._id);
                }}
              >
                Join
              </Button>
            )}
          </Box>
        ))}

        <Divider sx={{ my: 2, borderColor: "#444" }} />

        <Typography sx={{ opacity: 0.7, mb: 1 }}>DIRECT MESSAGES</Typography>

        {filteredUsers
          .filter((u) => u._id !== currentUserId)
          .map((user) => (
            <Box
              key={user._id}
              sx={{ p: 1, borderRadius: 1, "&:hover": { backgroundColor: "#4A4D52" } }}
              onClick={() =>
                setSelectedChat({
                  type: "dm",
                  _id: user._id,          
                  name: user.email,
                })
              }
            >
              {user.email}
            </Box>
          ))}
      </Box>

      {/* CHAT AREA */}
      <Box sx={{ flexGrow: 1, p: 2 }}>
  {!selectedChat ? (
    <Typography>Select a group or user</Typography>
  ) : (
    <ChatWindow selectedChat={selectedChat} />
  )}
</Box>
    </Box>
  );
}
