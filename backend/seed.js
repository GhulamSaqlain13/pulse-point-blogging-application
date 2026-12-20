import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config({ path: "./config/config.env" });

// Define schemas inline to avoid import issues
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: Number,
    role: { type: String, enum: ["Reader", "Author"] },
    password: { type: String, select: false },
    avatar: { public_id: String, url: String },
    education: String,
    createdOn: { type: Date, default: Date.now },
});

const blogSchema = new mongoose.Schema({
    title: String,
    mainImage: { public_id: String, url: String },
    intro: String,
    paraOneImage: { public_id: String, url: String },
    paraOneDescription: String,
    paraOneTitle: String,
    paraTwoImage: { public_id: String, url: String },
    paraTwoDescription: String,
    paraTwoTitle: String,
    paraThreeImage: { public_id: String, url: String },
    paraThreeDescription: String,
    paraThreeTitle: String,
    category: String,
    createdBy: { type: mongoose.Schema.ObjectId, ref: "User" },
    authorName: String,
    authorAvatar: String,
    published: { type: Boolean, default: false },
});

const User = mongoose.model("User", userSchema);
const Blog = mongoose.model("Blog", blogSchema);

// Sample data
const usersData = [
    { name: "Ahmed Khan", email: "ahmed.khan@example.com", phone: 3001234567, role: "Author", education: "MS Computer Science", avatar: "https://randomuser.me/api/portraits/men/1.jpg" },
    { name: "Fatima Ali", email: "fatima.ali@example.com", phone: 3002345678, role: "Author", education: "BS Software Engineering", avatar: "https://randomuser.me/api/portraits/women/2.jpg" },
    { name: "Hassan Raza", email: "hassan.raza@example.com", phone: 3003456789, role: "Author", education: "PhD Data Science", avatar: "https://randomuser.me/api/portraits/men/3.jpg" },
    { name: "Ayesha Malik", email: "ayesha.malik@example.com", phone: 3004567890, role: "Author", education: "MS Artificial Intelligence", avatar: "https://randomuser.me/api/portraits/women/4.jpg" },
    { name: "Bilal Ahmed", email: "bilal.ahmed@example.com", phone: 3005678901, role: "Author", education: "BS Information Technology", avatar: "https://randomuser.me/api/portraits/men/5.jpg" },
    { name: "Zainab Shah", email: "zainab.shah@example.com", phone: 3006789012, role: "Reader", education: "BS Business Administration", avatar: "https://randomuser.me/api/portraits/women/6.jpg" },
    { name: "Usman Tariq", email: "usman.tariq@example.com", phone: 3007890123, role: "Author", education: "MS Cybersecurity", avatar: "https://randomuser.me/api/portraits/men/7.jpg" },
    { name: "Mariam Qureshi", email: "mariam.qureshi@example.com", phone: 3008901234, role: "Author", education: "BS Computer Science", avatar: "https://randomuser.me/api/portraits/women/8.jpg" },
    { name: "Imran Hussain", email: "imran.hussain@example.com", phone: 3009012345, role: "Reader", education: "MS Finance", avatar: "https://randomuser.me/api/portraits/men/9.jpg" },
    { name: "Sara Iqbal", email: "sara.iqbal@example.com", phone: 3010123456, role: "Author", education: "PhD Machine Learning", avatar: "https://randomuser.me/api/portraits/women/10.jpg" },
    { name: "Ali Abbas", email: "ali.abbas@example.com", phone: 3011234567, role: "Author", education: "MS Cloud Computing", avatar: "https://randomuser.me/api/portraits/men/11.jpg" },
    { name: "Hina Nawaz", email: "hina.nawaz@example.com", phone: 3012345678, role: "Reader", education: "BS Marketing", avatar: "https://randomuser.me/api/portraits/women/12.jpg" },
];

const categories = ["Technology", "Lifestyle", "Sports", "Travel", "Economics", "Health"];

const blogTemplates = [
    {
        title: "The Future of Artificial Intelligence in 2024",
        category: "Technology",
        intro: "Artificial Intelligence has transformed every aspect of our lives, from the way we work to how we interact with technology. As we move further into 2024, the landscape of AI continues to evolve at an unprecedented pace. This comprehensive exploration delves into the latest developments, challenges, and opportunities that AI presents. From machine learning breakthroughs to ethical considerations, we examine how these technologies are reshaping industries and creating new possibilities for innovation.",
        paraOneTitle: "Machine Learning Advances",
        paraOneDescription: "Recent advancements in machine learning algorithms have enabled computers to process and understand complex patterns in data with remarkable accuracy. Deep learning models are now capable of tasks that were once thought impossible, from generating creative content to making medical diagnoses.",
        paraTwoTitle: "AI in Healthcare",
        paraTwoDescription: "The healthcare industry has embraced AI technologies to improve patient outcomes and streamline operations. From early disease detection to personalized treatment plans, AI is revolutionizing how medical professionals approach patient care.",
        paraThreeTitle: "Ethical Considerations",
        paraThreeDescription: "As AI becomes more prevalent, important ethical questions arise about privacy, bias, and the future of work. Addressing these concerns requires collaboration between technologists, policymakers, and society at large.",
    },
    {
        title: "10 Tips for a Healthier Lifestyle",
        category: "Health",
        intro: "Living a healthy lifestyle is about making conscious choices every day that contribute to your overall well-being. In today's fast-paced world, it can be challenging to prioritize health amidst work, family, and social obligations. However, small changes can lead to significant improvements in your physical and mental health. This guide provides practical tips that you can incorporate into your daily routine to live a happier, healthier life. From nutrition to exercise, sleep to stress management, we cover all aspects of wellness.",
        paraOneTitle: "Nutrition Fundamentals",
        paraOneDescription: "A balanced diet is the foundation of good health. Focus on whole foods, including plenty of fruits, vegetables, lean proteins, and whole grains. Limit processed foods and added sugars to maintain optimal health.",
        paraTwoTitle: "Exercise Regularly",
        paraTwoDescription: "Physical activity is essential for maintaining a healthy body and mind. Aim for at least 150 minutes of moderate exercise per week, including both cardiovascular activities and strength training.",
        paraThreeTitle: "Mental Wellness",
        paraThreeDescription: "Mental health is just as important as physical health. Practice mindfulness, maintain social connections, and don't hesitate to seek professional help when needed. A healthy mind contributes to a healthy body.",
    },
    {
        title: "Exploring the Hidden Gems of Northern Pakistan",
        category: "Travel",
        intro: "Northern Pakistan is home to some of the most breathtaking landscapes on Earth. From the towering peaks of the Karakoram to the serene valleys of Hunza and Swat, this region offers unparalleled natural beauty. Adventure seekers and nature lovers alike will find countless opportunities to explore pristine wilderness, ancient cultures, and warm hospitality. This travel guide takes you on a journey through the lesser-known destinations that make Northern Pakistan a truly magical place to visit and explore.",
        paraOneTitle: "Hunza Valley",
        paraOneDescription: "Known as the gem of the North, Hunza Valley offers stunning views of snow-capped peaks, terraced fields, and crystal-clear rivers. The valley is also home to ancient forts and a rich cultural heritage.",
        paraTwoTitle: "Fairy Meadows",
        paraTwoDescription: "Nestled at the base of Nanga Parbat, Fairy Meadows is a grassland that offers one of the most spectacular views in Pakistan. The trek to reach this paradise is challenging but immensely rewarding.",
        paraThreeTitle: "Skardu",
        paraThreeDescription: "Skardu serves as the gateway to some of the world's highest peaks, including K2. The region features stunning lakes, ancient rock carvings, and a unique Balti culture waiting to be discovered.",
    },
    {
        title: "Understanding Global Economic Trends",
        category: "Economics",
        intro: "The global economy is experiencing significant shifts driven by technological innovation, changing demographics, and geopolitical developments. Understanding these trends is crucial for businesses, investors, and policymakers alike. From the rise of digital currencies to the impact of climate change on markets, economic landscapes are being reshaped in profound ways. This analysis examines the key factors influencing global economic performance and what they mean for the future of international trade and finance.",
        paraOneTitle: "Digital Economy",
        paraOneDescription: "The digital transformation of the economy continues to accelerate, with e-commerce, fintech, and digital services leading growth. Companies that embrace digital technologies are better positioned to compete in the modern marketplace.",
        paraTwoTitle: "Emerging Markets",
        paraTwoDescription: "Emerging markets are playing an increasingly important role in the global economy. Countries in Asia, Africa, and South America are experiencing rapid growth and attracting significant foreign investment.",
        paraThreeTitle: "Sustainable Finance",
        paraThreeDescription: "Environmental, social, and governance (ESG) considerations are becoming mainstream in investment decisions. Sustainable finance is not just about doing good—it's increasingly seen as good business practice.",
    },
    {
        title: "The Rise of Electric Vehicles",
        category: "Technology",
        intro: "Electric vehicles are revolutionizing the automotive industry and changing how we think about transportation. With advancements in battery technology, expanding charging infrastructure, and growing environmental awareness, EVs are becoming increasingly attractive to consumers worldwide. Major automakers are investing billions in electric vehicle development, signaling a fundamental shift in the industry. This comprehensive look at the EV revolution explores the technology, market dynamics, and environmental implications of this transformation.",
        paraOneTitle: "Battery Technology",
        paraOneDescription: "Improvements in lithium-ion batteries and the development of solid-state batteries are extending range and reducing charging times. These advances are making EVs more practical for everyday use.",
        paraTwoTitle: "Charging Infrastructure",
        paraTwoDescription: "The expansion of charging networks is crucial for EV adoption. Governments and private companies are investing in fast-charging stations to make long-distance travel in electric vehicles convenient.",
        paraThreeTitle: "Environmental Impact",
        paraThreeDescription: "While EVs produce zero direct emissions, their overall environmental impact depends on how electricity is generated. The shift to renewable energy sources makes electric vehicles even more sustainable.",
    },
    {
        title: "Cricket World Cup 2024 Preview",
        category: "Sports",
        intro: "The Cricket World Cup 2024 promises to be one of the most exciting tournaments in the sport's history. With traditional powerhouses and emerging teams competing for glory, fans around the world are eagerly anticipating the action. This preview examines the contenders, key players to watch, and the factors that could determine the outcome of this prestigious event. From batting prowess to bowling excellence, we analyze what it takes to lift the coveted trophy in cricket's biggest tournament.",
        paraOneTitle: "Top Contenders",
        paraOneDescription: "India, Australia, and England enter the tournament as favorites based on their recent performances. However, teams like Pakistan, New Zealand, and South Africa have the talent to cause upsets.",
        paraTwoTitle: "Players to Watch",
        paraTwoDescription: "Star players like Virat Kohli, Pat Cummins, and Babar Azam will be key to their teams' success. Young talents are also emerging who could make a significant impact on the world stage.",
        paraThreeTitle: "Tournament Format",
        paraThreeDescription: "The tournament format ensures competitive matches throughout. Pool stages followed by knockout rounds create drama and excitement as teams battle for a place in the finals.",
    },
    {
        title: "Minimalist Living: A Complete Guide",
        category: "Lifestyle",
        intro: "Minimalism is more than just owning fewer things—it's a lifestyle philosophy that emphasizes intentionality and purpose. In a world of constant consumption and digital noise, many people are finding freedom and fulfillment through simplicity. This guide explores the principles of minimalist living and provides practical advice for those looking to declutter their lives, both physically and mentally. From organizing your space to managing your time, discover how less can truly be more.",
        paraOneTitle: "Decluttering Your Space",
        paraOneDescription: "Start your minimalist journey by evaluating your possessions. Keep items that serve a purpose or bring joy, and let go of the rest. A clutter-free environment promotes clarity and peace of mind.",
        paraTwoTitle: "Digital Minimalism",
        paraTwoDescription: "Our digital lives can be just as cluttered as our physical spaces. Limit social media use, unsubscribe from unnecessary emails, and be intentional about your screen time.",
        paraThreeTitle: "Mindful Consumption",
        paraThreeDescription: "Before making purchases, ask yourself if the item is truly necessary. Investing in quality over quantity reduces waste and leads to more satisfaction with what you own.",
    },
    {
        title: "Web Development Trends for Modern Developers",
        category: "Technology",
        intro: "The web development landscape is constantly evolving with new frameworks, tools, and best practices emerging regularly. Staying current with these trends is essential for developers who want to build modern, efficient, and user-friendly applications. From the rise of JAMstack architecture to the growing importance of web accessibility, this article explores the technologies and approaches that are shaping the future of web development. Whether you're a seasoned developer or just starting out, understanding these trends will help you stay competitive.",
        paraOneTitle: "Frontend Frameworks",
        paraOneDescription: "React, Vue, and Svelte continue to dominate the frontend landscape. Each offers unique advantages for building interactive user interfaces, and choosing the right one depends on your project requirements.",
        paraTwoTitle: "API-First Development",
        paraTwoDescription: "Building applications with an API-first approach enables flexibility and scalability. RESTful APIs and GraphQL provide powerful ways to manage data and enable seamless integration between services.",
        paraThreeTitle: "Performance Optimization",
        paraThreeDescription: "Web performance directly impacts user experience and SEO. Techniques like lazy loading, code splitting, and caching are essential for creating fast, responsive web applications.",
    },
    {
        title: "Mental Health Awareness in the Workplace",
        category: "Health",
        intro: "Mental health in the workplace has become a critical concern for organizations worldwide. The pressures of modern work life, combined with the challenges brought by remote work and digital connectivity, have highlighted the need for better mental health support. Companies that prioritize employee well-being see improvements in productivity, retention, and overall workplace culture. This article examines the importance of mental health awareness and provides strategies for creating supportive work environments that benefit both employees and organizations.",
        paraOneTitle: "Recognizing Signs",
        paraOneDescription: "Understanding the signs of mental health struggles is the first step toward providing support. Managers and colleagues should be aware of changes in behavior, productivity, and engagement that might indicate someone is struggling.",
        paraTwoTitle: "Creating Support Systems",
        paraTwoDescription: "Organizations should provide resources such as employee assistance programs, counseling services, and mental health days. Creating a culture where seeking help is encouraged reduces stigma and promotes well-being.",
        paraThreeTitle: "Work-Life Balance",
        paraThreeDescription: "Encouraging healthy boundaries between work and personal life is essential. Flexible working arrangements and reasonable expectations help prevent burnout and support long-term mental health.",
    },
    {
        title: "The Art of Pakistani Cuisine",
        category: "Lifestyle",
        intro: "Pakistani cuisine is a rich tapestry of flavors, spices, and cooking traditions that reflect the country's diverse cultural heritage. From the aromatic biryanis of Sindh to the hearty kebabs of Punjab, each region offers unique culinary experiences. This exploration of Pakistani food delves into the history, ingredients, and techniques that make this cuisine so distinctive. Whether you're a food enthusiast or curious about South Asian cooking, discover the delicious world of Pakistani gastronomy and the stories behind beloved dishes.",
        paraOneTitle: "Regional Specialties",
        paraOneDescription: "Each province of Pakistan has its signature dishes. Karachi is famous for its BBQ, Lahore for its nihari and paye, while Peshawar offers unique Pashto cuisine with its distinctive use of meat and bread.",
        paraTwoTitle: "Essential Spices",
        paraTwoDescription: "The backbone of Pakistani cooking lies in its spices. Cumin, coriander, turmeric, and garam masala create the complex flavor profiles that define dishes like curry, korma, and biryani.",
        paraThreeTitle: "Street Food Culture",
        paraThreeDescription: "Pakistani street food is legendary, from gol gappay to chaat and samosas. These affordable, flavorful snacks are an integral part of daily life and social gatherings across the country.",
    },
    {
        title: "Sustainable Architecture for the Future",
        category: "Technology",
        intro: "Sustainable architecture is transforming how we design and construct buildings, prioritizing environmental responsibility alongside aesthetic and functional considerations. As climate change concerns grow, architects and builders are embracing green building practices that reduce energy consumption, minimize waste, and create healthier living spaces. This comprehensive look at sustainable architecture explores innovative materials, design principles, and technologies that are shaping the built environment of tomorrow. From passive house designs to living walls, discover how architecture is going green.",
        paraOneTitle: "Green Building Materials",
        paraOneDescription: "Sustainable materials like bamboo, recycled steel, and hempcrete are replacing traditional building materials. These alternatives offer environmental benefits without compromising structural integrity or aesthetics.",
        paraTwoTitle: "Energy Efficiency",
        paraTwoDescription: "Modern sustainable buildings incorporate solar panels, smart HVAC systems, and advanced insulation to minimize energy consumption. Net-zero buildings that produce as much energy as they consume are becoming increasingly common.",
        paraThreeTitle: "Biophilic Design",
        paraThreeDescription: "Incorporating natural elements into building design improves occupant well-being and reduces environmental impact. Living walls, natural lighting, and indoor gardens create connections with nature in urban environments.",
    },
    {
        title: "Football: The Beautiful Game",
        category: "Sports",
        intro: "Football, known as soccer in some countries, is the world's most popular sport, uniting billions of fans across every continent. From local matches to global tournaments like the World Cup, football creates moments of joy, drama, and unforgettable memories. This celebration of the beautiful game explores its history, greatest players, and the culture that surrounds it. Whether you're a lifelong fan or new to the sport, discover what makes football such a powerful force in bringing people together and inspiring passion around the world.",
        paraOneTitle: "History of the Game",
        paraOneDescription: "Modern football originated in England in the 19th century, but versions of the game have been played for centuries across different cultures. The establishment of FIFA in 1904 led to the sport's global organization and growth.",
        paraTwoTitle: "Legendary Players",
        paraTwoDescription: "From Pele to Maradona, Messi to Ronaldo, football has produced athletes who transcend the sport. These legends inspire generations of players and fans with their skill, dedication, and competitive spirit.",
        paraThreeTitle: "Fan Culture",
        paraThreeDescription: "Football fandom is a global phenomenon with unique traditions, chants, and rivalries. The passion of supporters creates electric atmospheres in stadiums and builds communities that extend far beyond the pitch.",
    },
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        // Clear existing data
        await User.deleteMany({});
        await Blog.deleteMany({});
        console.log("Cleared existing data");

        // Create users
        const hashedPassword = await bcrypt.hash("Password123", 10);
        const createdUsers = [];

        for (const userData of usersData) {
            const user = await User.create({
                name: userData.name,
                email: userData.email,
                phone: userData.phone,
                role: userData.role,
                password: hashedPassword,
                avatar: {
                    public_id: `avatar_${Date.now()}_${Math.random()}`,
                    url: userData.avatar,
                },
                education: userData.education,
            });
            createdUsers.push(user);
            console.log(`Created user: ${user.name}`);
        }

        // Create blogs (only for Authors)
        const authors = createdUsers.filter(u => u.role === "Author");

        for (let i = 0; i < blogTemplates.length; i++) {
            const template = blogTemplates[i];
            const author = authors[i % authors.length];
            const imageId = i + 1;

            const blog = await Blog.create({
                title: template.title,
                mainImage: {
                    public_id: `blog_main_${Date.now()}_${i}`,
                    url: `https://picsum.photos/seed/blog${imageId}/800/400`,
                },
                intro: template.intro,
                paraOneTitle: template.paraOneTitle,
                paraOneDescription: template.paraOneDescription,
                paraOneImage: {
                    public_id: `blog_para1_${Date.now()}_${i}`,
                    url: `https://picsum.photos/seed/para1_${imageId}/600/300`,
                },
                paraTwoTitle: template.paraTwoTitle,
                paraTwoDescription: template.paraTwoDescription,
                paraTwoImage: {
                    public_id: `blog_para2_${Date.now()}_${i}`,
                    url: `https://picsum.photos/seed/para2_${imageId}/600/300`,
                },
                paraThreeTitle: template.paraThreeTitle,
                paraThreeDescription: template.paraThreeDescription,
                paraThreeImage: {
                    public_id: `blog_para3_${Date.now()}_${i}`,
                    url: `https://picsum.photos/seed/para3_${imageId}/600/300`,
                },
                category: template.category,
                createdBy: author._id,
                authorName: author.name,
                authorAvatar: author.avatar.url,
                published: true,
            });
            console.log(`Created blog: ${blog.title}`);
        }

        console.log("\n=== Seeding Complete ===");
        console.log(`Created ${createdUsers.length} users`);
        console.log(`Created ${blogTemplates.length} blogs`);
        console.log("\nTest login credentials:");
        console.log("Email: ahmed.khan@example.com");
        console.log("Password: Password123");

        process.exit(0);
    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
}

seedDatabase();
