import React from "react";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Avatar,
  Stack,
  Chip,
  TextField,
} from "@mui/material";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import BoltIcon from "@mui/icons-material/Bolt";

// -----------------------------
// Sample data (replace later)
// -----------------------------
const categories = [
  { id: 1, name: "Developers", icon: <BoltIcon />, count: "1.2k" },
  { id: 2, name: "Designers", icon: <StarBorderIcon />, count: "820" },
  { id: 3, name: "Writers", icon: <PeopleOutlineIcon />, count: "540" },
  { id: 4, name: "Marketers", icon: <WorkOutlineIcon />, count: "390" },
  { id: 5, name: "Video Editors", icon: <StarBorderIcon />, count: "260" },
  { id: 6, name: "Product", icon: <BoltIcon />, count: "150" },
];

const featuredProfiles = [
  {
    id: 1,
    name: "Anjali",
    role: "UI Designer",
    skills: ["Figma", "UI"],
    rating: 4.9,
  },
  {
    id: 2,
    name: "Rohit",
    role: "Fullstack Dev",
    skills: ["React", "Node"],
    rating: 4.8,
  },
  {
    id: 3,
    name: "Priya",
    role: "Content Writer",
    skills: ["SEO", "Blog"],
    rating: 4.7,
  },
];

const howItWorks = [
  {
    title: "Create Profile",
    desc: "Tell people what you do and what you're looking for.",
  },
  {
    title: "Find Collaborators",
    desc: "Browse categories and featured profiles.",
  },
  { title: "Start Collaborating", desc: "Message, plan, and build together." },
];

const testimonials = [
  {
    id: 1,
    name: "Sam",
    role: "Founder",
    quote: "Found a co-founder within days.",
  },
  {
    id: 2,
    name: "Maya",
    role: "Freelancer",
    quote: "Great talent and fast responses.",
  },
];

// -----------------------------
// Small reusable animation props
// -----------------------------
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

// -----------------------------
// Components
// -----------------------------
function CategoriesGrid() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <motion.div {...reveal}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: 800 }}
          >
            Explore Categories
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mb: 4 }}>
            Find collaborators by skills and interests — fast.
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          {categories.map((c, idx) => (
            <Grid item xs={12} sm={6} md={4} key={c.id}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                viewport={{ once: true }}
              >
                <Card
                  elevation={3}
                  sx={{
                    borderRadius: 3,
                    p: 2,
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                  }}
                >
                  <Avatar
                    sx={{ bgcolor: "primary.main", width: 56, height: 56 }}
                  >
                    {c.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {c.name}
                    </Typography>
                    <Typography color="text.secondary">
                      {c.count} collaborators
                    </Typography>
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function HowItWorks() {
  return (
    <Box
      sx={{
        py: 8,
        background:
          "linear-gradient(180deg, rgba(11,102,255,0.04), transparent)",
      }}
    >
      <Container maxWidth="lg">
        <motion.div {...reveal}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: 800 }}
          >
            How Collabify Works
          </Typography>
        </motion.div>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {howItWorks.map((step, i) => (
            <Grid item xs={12} md={4} key={i}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Card sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {step.title}
                  </Typography>
                  <Typography color="text.secondary">{step.desc}</Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function FeaturedProfiles() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <motion.div {...reveal}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: 800 }}
          >
            Featured Collaborators
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mb: 4 }}>
            Handpicked profiles based on activity and reviews.
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          {featuredProfiles.map((p, idx) => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
              >
                <Card elevation={4} sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: "primary.main" }}>
                        {p.name[0]}
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontWeight: 700 }}>
                          {p.name}
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                          {p.role}
                        </Typography>
                      </Box>
                    </Stack>

                    <Box
                      sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}
                    >
                      {p.skills.map((t) => (
                        <Chip key={t} label={t} size="small" />
                      ))}
                    </Box>

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ mt: 2 }}
                    >
                      <Typography variant="subtitle2" color="text.secondary">
                        ⭐ {p.rating}
                      </Typography>
                      <Button variant="contained" size="small">
                        Connect
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function UseCases() {
  const rows = [
    { title: "Startups", desc: "Hire short-term talent, find co-founders." },
    {
      title: "Creators",
      desc: "Find editors, designers, and promotion partners.",
    },
    { title: "Students", desc: "Form project teams and study buddies." },
    { title: "Freelancers", desc: "Find clients and cross-skill partners." },
  ];
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <motion.div {...reveal}>
          <Typography variant="h4" align="center" sx={{ fontWeight: 800 }}>
            Use Cases
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mb: 4 }}>
            Collabify works for many kinds of users. Pick your scenario.
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          {rows.map((r, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
              >
                <Card sx={{ p: 2, borderRadius: 3 }}>
                  <Typography sx={{ fontWeight: 700 }}>{r.title}</Typography>
                  <Typography
                    color="text.secondary"
                    variant="body2"
                    sx={{ mt: 1 }}
                  >
                    {r.desc}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function CollaborationFeed() {
  // sample posts
  const posts = [
    {
      id: 1,
      name: "Riya",
      need: "React dev for 2-week project",
      tags: ["React", "Frontend"],
    },
    {
      id: 2,
      name: "Dev",
      need: "Video editor for YouTube series",
      tags: ["Video", "Editing"],
    },
  ];

  return (
    <Box
      sx={{
        py: 8,
        background:
          "linear-gradient(180deg, transparent, rgba(11,102,255,0.02))",
      }}
    >
      <Container maxWidth="lg">
        <motion.div {...reveal}>
          <Typography variant="h4" align="center" sx={{ fontWeight: 800 }}>
            Collaboration Feed
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mb: 4 }}>
            Recent requests from the community.
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          {posts.map((p, i) => (
            <Grid item xs={12} md={6} key={p.id}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Card sx={{ p: 2, borderRadius: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar>{p.name[0]}</Avatar>
                    <Box>
                      <Typography sx={{ fontWeight: 700 }}>{p.name}</Typography>
                      <Typography color="text.secondary">{p.need}</Typography>
                    </Box>
                    <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>
                      {p.tags.map((t) => (
                        <Chip key={t} label={t} size="small" />
                      ))}
                    </Box>
                  </Stack>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function Testimonials() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="lg">
        <motion.div {...reveal}>
          <Typography variant="h4" align="center" sx={{ fontWeight: 800 }}>
            Success Stories
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mb: 4 }}>
            Real experiences from Collabify users.
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          {testimonials.map((t, i) => (
            <Grid item xs={12} md={6} key={t.id}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                viewport={{ once: true }}
              >
                <Card sx={{ p: 3, borderRadius: 3 }}>
                  <Typography sx={{ fontWeight: 700 }}>
                    {t.name} —{" "}
                    <Typography component="span" color="text.secondary">
                      {t.role}
                    </Typography>
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {t.quote}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function USPAndNewsletter() {
  return (
    <Box
      sx={{
        py: 8,
        background:
          "linear-gradient(180deg, rgba(11,102,255,0.03), transparent)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div {...reveal}>
              <Typography variant="h4" sx={{ fontWeight: 800 }}>
                Why Collabify?
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2 }}>
                Quick, trustable matches; AI-powered suggestions; zero
                commission for early users.
              </Typography>

              <Box sx={{ display: "flex", gap: 2, mt: 3, flexWrap: "wrap" }}>
                <Chip label="No Commissions" variant="outlined" />
                <Chip label="AI Suggestions" variant="outlined" />
                <Chip label="Fast Matches" variant="outlined" />
              </Box>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <motion.div {...reveal}>
              <Card sx={{ p: 3, borderRadius: 3 }}>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                  Join our newsletter
                </Typography>
                <Typography
                  color="text.secondary"
                  variant="body2"
                  sx={{ mb: 2 }}
                >
                  Get collaboration tips and success stories.
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <TextField
                    variant="outlined"
                    placeholder="Your email"
                    size="small"
                    fullWidth
                  />
                  <Button variant="contained">Subscribe</Button>
                </Stack>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function FinalCTA() {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card sx={{ p: 4, borderRadius: 3, textAlign: "center" }}>
            <Typography variant="h4" sx={{ fontWeight: 900 }}>
              Ready to collaborate?
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
              Create your profile and find your next partner today.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="contained" size="large">
                Create Profile
              </Button>
              <Button variant="outlined" size="large">
                Explore
              </Button>
            </Stack>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
}

// -----------------------------
// Exported Middle Section (composes above parts)
// -----------------------------
export default function Middlepage() {
  return (
    <Box component="section">
      <CategoriesGrid />
      <HowItWorks />
      <FeaturedProfiles />
      <UseCases />
      <CollaborationFeed />
      <Testimonials />
      <USPAndNewsletter />
      <FinalCTA />
    </Box>
  );
}
