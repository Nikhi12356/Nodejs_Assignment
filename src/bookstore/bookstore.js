
const mongoose = require("mongoose");

// 1. Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/bookstoreDB", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}

// 2. Define Schema & Model
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number,
});

const Book = mongoose.model("Book", bookSchema);

// 3. CRUD Operations
async function run() {
  await connectDB();

  // Insert a book
  const newBook = new Book({ title: "Atomic Habits", author: "James Clear", price: 499 });
  await newBook.save();
  console.log("📖 Book added:", newBook);

  // Fetch all books
  const allBooks = await Book.find();
  console.log("📚 All Books:", allBooks);

  // Find a book by title
  const foundBook = await Book.findOne({ title: "Atomic Habits" });
  console.log("🔎 Found Book:", foundBook);

  // Update book price
  const updatedBook = await Book.findOneAndUpdate(
    { title: "Atomic Habits" },
    { price: 550 },
    { new: true }
  );
  console.log("💰 Updated Book:", updatedBook);

  mongoose.connection.close();
}

run();
