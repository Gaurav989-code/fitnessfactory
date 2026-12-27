import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is missing from environment variables.");
    }

    // Connect to MongoDB Atlas
    const connection = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    console.log("--------------------------------------");
    console.log("MongoDB Connected Successfully");
    console.log(`Database Host: ${connection.connection.host}`);
    console.log(`Database Name: ${connection.connection.name}`);
    console.log("--------------------------------------");

    return connection;
  } catch (error) {
    console.error("--------------------------------------");
    console.error("MongoDB Connection Failed");
    console.error(error.message);
    console.error("--------------------------------------");

    process.exit(1);
  }
};

// Monitor database connection events
mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected.");
});

mongoose.connection.on("reconnected", () => {
  console.log("MongoDB reconnected successfully.");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB error:", error.message);
});

export default connectDB;
