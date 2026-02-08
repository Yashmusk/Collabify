import { Box, Typography, Divider } from "@mui/material";

const GroupDetails = ({ selectedChat }) => {
  const members = selectedChat.members || [];
  const previewmembers = members.slice(0, 3);
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        #{selectedChat.name}
      </Typography>

      <Typography variant="body1" sx={{ mb: 1 }}>
        Members:
      </Typography>

      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
        {previewmembers.map((member) => (
          <Box
            key={member._id}
            sx={{
              backgroundColor: "#eee",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "14px",
            }}
          >
            {member.email}
          </Box>
        ))}

        {members.length > 3 && (
          <Typography
            sx={{ cursor: "pointer", color: "blue" }}
            onClick={() => alert("show full modal list here")}
          >
            +{members.length - 3} more
          </Typography>
        )}
      </Box>

      <Divider sx={{ my: 2 }} />

      <Typography variant="body2" color="gray">
        (Messages will appear soon here...)
      </Typography>
    </Box>
  );
};

export default GroupDetails;
