import React from "react";
import { Box, Typography, Grid, Link } from "@mui/material";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      style={{
        bottom: 0,
        width: "100%",
      }}
    >
      <Box
        sx={{
          backgroundColor: "transparent",
          color: "black",
          pt: 8,
          pb: 4,
          px: 4,
        }}
      >
        {/* Columns */}
        <Grid
          container
          spacing={4}
          sx={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* Column 1 - Brand */}
          <Grid item xs={12} md={4}>
            <Typography variant="h4" fontWeight="bold">
              Collabify
            </Typography>
            <Typography mt={2} color="#ccc">
              Smart teamwork powered by AI.
            </Typography>
          </Grid>

          {/* Column 2 - Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Quick Links
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {["Chat", "Notes", "AI Agents"].map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 6, opacity: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href="#"
                    underline="none"
                    color="black"
                    sx={{ fontSize: "16px", "&:hover": { color: "black" } }}
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </Box>
          </Grid>

          {/* Column 3 - Contact */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="600" mb={2}>
              Contact
            </Typography>
            <Typography color="#ccc">support@collabify.com</Typography>
          </Grid>
        </Grid>

        {/* Bottom copyright */}
        <Typography textAlign="center" mt={6} color="#777" fontSize="14px">
          © 2025 Collabify — All rights reserved.
        </Typography>
      </Box>
    </motion.footer>
  );
}
