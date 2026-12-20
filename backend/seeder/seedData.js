import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../models/userSchema.js";
import { Blog } from "../models/blogSchema.js";

dotenv.config({ path: "./config/config.env" });

// Sample images from Unsplash (public URLs)
const IMAGES = {
  travel_one: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  travel_two: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800",
  bugatti_two: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
  bugatti_three: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
  gaming_one: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800",
  gaming_three: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
  business_one: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  business_two: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
  economy_one: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
  economy_two: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800",
  blog: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800",
  user: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
  user_female: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
  user_male_2: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
  user_female_2: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800",
  user_male_3: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800",
  user_female_3: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800",
  user_male_4: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800",
  user_female_4: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800",
};

// Sample Reader
const READER = {
  name: "Ahmed Hassan",
  email: "ahmed@gmail.com",
  phone: 1234567899,
  role: "Reader",
  password: "password123",
  education: "Graduation",
  avatar: { public_id: "reader_1", url: IMAGES.user_male_2 },
};

// Sample Authors
const AUTHORS = [
  {
    name: "Ghulam Saqlain",
    email: "gs@gmail.com",
    phone: 1234567890,
    role: "Author",
    password: "password123",
    education: "Graduation",
    avatar: { public_id: "user_1", url: IMAGES.user },
  },
  {
    name: "Ayesha Khan",
    email: "ayesha@gmail.com",
    phone: 1234567891,
    role: "Author",
    password: "password123",
    education: "Masters",
    avatar: { public_id: "user_2", url: IMAGES.user_female },
  },
  {
    name: "Hamza Ali",
    email: "hamza@gmail.com",
    phone: 1234567892,
    role: "Author",
    password: "password123",
    education: "Graduation",
    avatar: { public_id: "user_3", url: IMAGES.user_male_2 },
  },
  {
    name: "Sara Malik",
    email: "sara@gmail.com",
    phone: 1234567893,
    role: "Author",
    password: "password123",
    education: "Masters",
    avatar: { public_id: "user_4", url: IMAGES.user_female_2 },
  },
  {
    name: "Usman Tariq",
    email: "usman@gmail.com",
    phone: 1234567894,
    role: "Author",
    password: "password123",
    education: "Graduation",
    avatar: { public_id: "user_5", url: IMAGES.user_male_3 },
  },
  {
    name: "Fatima Noor",
    email: "fatima@gmail.com",
    phone: 1234567895,
    role: "Author",
    password: "password123",
    education: "PhD",
    avatar: { public_id: "user_6", url: IMAGES.user_female_3 },
  },
  {
    name: "Bilal Ahmed",
    email: "bilal@gmail.com",
    phone: 1234567896,
    role: "Author",
    password: "password123",
    education: "Intermediate",
    avatar: { public_id: "user_7", url: IMAGES.user_male_4 },
  },
  {
    name: "Zainab Raza",
    email: "zainab@gmail.com",
    phone: 1234567897,
    role: "Author",
    password: "password123",
    education: "Masters",
    avatar: { public_id: "user_8", url: IMAGES.user_female_4 },
  },
];

// Sample blog content
const INTRO_TEXT = `Every journey starts with a small decision, and the best ones usually surprise you. In this piece we look at what changed, why it matters, and what you can take from it into your own work and life. We spoke with people closest to the story, gathered the numbers, and tried to separate the signal from the noise.

The world is constantly evolving, and staying ahead means understanding these changes deeply. Whether you're a professional in this field or simply curious about how things work, this article will give you insights that matter. We've done the research so you don't have to, bringing together expert opinions, real-world examples, and actionable takeaways.`;

const SECTION_ONE = `The first thing to understand is that nothing happens in isolation. Every trend we see today is connected to decisions made years ago, technologies that matured at just the right time, and cultural shifts that opened new possibilities.

When we started researching this topic, we expected to find simple answers. Instead, we discovered a web of interconnected factors that paint a much more nuanced picture. This complexity is what makes the subject so fascinating.`;

const SECTION_TWO = `Looking at the data, several patterns emerge. First, timing matters more than most people realize. Second, execution beats strategy every time. Third, the best outcomes come from iteration, not perfection.

These insights might seem obvious in hindsight, but they were hard-won lessons for the people we interviewed. Many had to fail multiple times before these principles became clear to them.`;

const SECTION_THREE = `So what does this mean for you? The takeaway is simple but powerful: start where you are, use what you have, and do what you can. Perfection is the enemy of progress.

As we move forward, the landscape will continue to change. But the fundamental principles we've discussed here will remain relevant. Keep learning, stay curious, and don't be afraid to challenge conventional wisdom.`;

// Blog data matching the design
const BLOGS_DATA = [
  {
    title: "Chasing light across the northern fjords",
    category: "Travel",
    img: "travel_one",
    authorIndex: 1, // Ayesha Khan
    published: true,
    paraOneTitle: "The Journey Begins",
    paraTwoTitle: "Discovering Hidden Gems",
    paraThreeTitle: "Lessons from the North",
  },
  {
    title: "Inside the engineering of a 1,500 hp hypercar",
    category: "Sports",
    img: "bugatti_two",
    authorIndex: 4, // Usman Tariq
    published: true,
    paraOneTitle: "Power and Precision",
    paraTwoTitle: "The Technology Behind Speed",
    paraThreeTitle: "The Future of Performance",
  },
  {
    title: "Why indie games are quietly winning the decade",
    category: "Technology",
    img: "gaming_one",
    authorIndex: 2, // Hamza Ali
    published: true,
    paraOneTitle: "The Rise of Independent Developers",
    paraTwoTitle: "Innovation Without Limits",
    paraThreeTitle: "What Big Studios Can Learn",
  },
  {
    title: "Small teams, big bets: lessons from bootstrapped founders",
    category: "Business",
    img: "business_one",
    authorIndex: 3, // Sara Malik
    published: true,
    paraOneTitle: "Starting with Nothing",
    paraTwoTitle: "Scaling Without Investors",
    paraThreeTitle: "The Bootstrap Mindset",
  },
  {
    title: "Inflation is cooling. What that means for your savings",
    category: "Economy",
    img: "economy_one",
    authorIndex: 5, // Fatima Noor
    published: true,
    paraOneTitle: "Understanding the Numbers",
    paraTwoTitle: "Impact on Daily Life",
    paraThreeTitle: "Smart Money Moves",
  },
  {
    title: "The slow-morning routine that changed my year",
    category: "Lifestyle",
    img: "blog",
    authorIndex: 0, // Ghulam Saqlain
    published: true,
    paraOneTitle: "Breaking Old Habits",
    paraTwoTitle: "The Morning Ritual",
    paraThreeTitle: "Unexpected Benefits",
  },
  {
    title: "A first-timer's guide to backpacking on a budget",
    category: "Travel",
    img: "travel_two",
    authorIndex: 0, // Ghulam Saqlain
    published: true,
    paraOneTitle: "Planning Your First Trip",
    paraTwoTitle: "Essential Gear and Tips",
    paraThreeTitle: "Making Memories, Not Debt",
  },
  {
    title: "Building a gaming PC in 2026: what actually matters",
    category: "Technology",
    img: "gaming_three",
    authorIndex: 6, // Bilal Ahmed
    published: true,
    paraOneTitle: "Components That Matter",
    paraTwoTitle: "Where to Spend, Where to Save",
    paraThreeTitle: "Future-Proofing Your Build",
  },
  {
    title: "Remote work and the new shape of the office",
    category: "Business",
    img: "business_two",
    authorIndex: 0, // Ghulam Saqlain
    published: false,
    paraOneTitle: "The Hybrid Reality",
    paraTwoTitle: "Tools for Distributed Teams",
    paraThreeTitle: "Culture Without Walls",
  },
  {
    title: "Track day diaries: speed, nerves and tyres",
    category: "Sports",
    img: "bugatti_three",
    authorIndex: 0, // Ghulam Saqlain
    published: true,
    paraOneTitle: "Preparing for the Track",
    paraTwoTitle: "The First Lap",
    paraThreeTitle: "Lessons Learned at Speed",
  },
  {
    title: "Emerging markets to watch in the coming year",
    category: "Economy",
    img: "economy_two",
    authorIndex: 7, // Zainab Raza
    published: false,
    paraOneTitle: "Global Trends",
    paraTwoTitle: "Regions of Opportunity",
    paraThreeTitle: "Risk and Reward",
  },
];

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "MERN_STACK_BLOGGING_APP",
    });
    console.log("Connected to database");
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }
};

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log("Clearing existing data...");
    await User.deleteMany({ role: { $in: ["Author", "Reader"] } });
    await Blog.deleteMany({});

    // Create reader
    console.log("Creating reader...");
    const reader = await User.create(READER);
    console.log(`  Created reader: ${reader.name}`);

    // Create authors (password will be hashed by schema pre-save hook)
    console.log("Creating authors...");
    const createdAuthors = [];
    for (const author of AUTHORS) {
      const user = await User.create(author);
      createdAuthors.push(user);
      console.log(`  Created author: ${user.name}`);
    }

    // Create blogs
    console.log("Creating blogs...");
    for (const blogData of BLOGS_DATA) {
      const author = createdAuthors[blogData.authorIndex];
      const blog = await Blog.create({
        title: blogData.title,
        category: blogData.category,
        intro: INTRO_TEXT,
        mainImage: {
          public_id: `blog_${blogData.img}`,
          url: IMAGES[blogData.img],
        },
        paraOneTitle: blogData.paraOneTitle,
        paraOneDescription: SECTION_ONE,
        paraOneImage: {
          public_id: `para1_${blogData.img}`,
          url: IMAGES[blogData.img],
        },
        paraTwoTitle: blogData.paraTwoTitle,
        paraTwoDescription: SECTION_TWO,
        paraThreeTitle: blogData.paraThreeTitle,
        paraThreeDescription: SECTION_THREE,
        published: blogData.published,
        createdBy: author._id,
        authorName: author.name,
        authorAvatar: author.avatar.url,
      });
      console.log(`  Created blog: ${blog.title}`);
    }

    console.log("\n✅ Database seeded successfully!");
    console.log(`   - 1 reader created`);
    console.log(`   - ${createdAuthors.length} authors created`);
    console.log(`   - ${BLOGS_DATA.length} blogs created`);
    console.log("\n📧 Login Credentials:");
    console.log("\n   READER:");
    console.log("   Email: ahmed@gmail.com");
    console.log("   Password: password123");
    console.log("\n   AUTHOR:");
    console.log("   Email: gs@gmail.com");
    console.log("   Password: password123");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
