const mongoose = require("mongoose");
//Write missing code here
mongoose
  .connect("mongodb+srv://fathimafidha:fidha@cluster0.kx5uzwx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")  .then(() => {

    console.log("Connected to MongoDB Atlas");
  })
  .catch((error) => {
    console.error("MongoDB connection error:",error);
  });
