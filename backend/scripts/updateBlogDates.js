import mongoose from "mongoose";
import dotenv from "dotenv";

// Load env variables
dotenv.config({ path: "./config/config.env" });

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  dbName: "MERN_STACK_BLOGGING_APP",
})
.then(() => console.log("Connected to database"))
.catch((err) => {
  console.log("Database connection error:", err);
  process.exit(1);
});

// Blog Schema (simplified for update)
const blogSchema = new mongoose.Schema({}, { strict: false });
const Blog = mongoose.model("Blog", blogSchema);

const updateBlogDates = async () => {
  try {
    const blogs = await Blog.find({});
    console.log(`Found ${blogs.length} blogs to update`);

    if (blogs.length === 0) {
      console.log("No blogs found");
      process.exit(0);
    }

    // Generate different dates spread over the last 30 days
    const now = new Date();

    for (let i = 0; i < blogs.length; i++) {
      const blog = blogs[i];

      // Spread dates: most recent blog is today, oldest is ~30 days ago
      const daysAgo = Math.floor((i / blogs.length) * 30);
      const hoursAgo = Math.floor(Math.random() * 24);

      const createdAt = new Date(now);
      createdAt.setDate(createdAt.getDate() - daysAgo);
      createdAt.setHours(createdAt.getHours() - hoursAgo);

      await Blog.findByIdAndUpdate(blog._id, {
        createdAt: createdAt,
        updatedAt: createdAt,
      });

      console.log(`Updated: "${blog.title}" → ${createdAt.toLocaleDateString()}`);
    }

    console.log("\n✅ All blogs updated with different dates!");
    process.exit(0);
  } catch (error) {
    console.error("Error updating blogs:", error);
    process.exit(1);
  }
};

updateBlogDates();
