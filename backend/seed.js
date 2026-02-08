import mongoose from "mongoose";
import Group from "./Group.js";

async function seed() {
  try {
    // 1. Connect to MongoDB
    await mongoose.connect("mongodb://127.0.0.1:27017/collabify");

    // 2. Define initial groups
    const groups = [
      {
        name: "Developers",
        description: "A group for frontend, backend & full-stack developers",
        members: [],
      },
      {
        name: "UI/UX Designers",
        description: "A workspace for designers to collaborate",
        members: [],
      },
      {
        name: "Marketing Team",
        description: "Growth, social media & SEO discussions",
        members: [],
      },
      {
        name: "Product Managers",
        description: "Roadmaps, product strategy & team alignment",
        members: [],
      },
      {
        name: "Content Writers",
        description: "Blogs, scripts, articles & content discussion",
        members: [],
      },
    ];

    // 3. Insert groups into DB
    await Group.insertMany(groups);

    console.log("Groups inserted successfully!");
  } catch (err) {
    console.error("Error inserting groups:", err);
  }

  // 4. Close connection
  mongoose.disconnect();
}

seed();
