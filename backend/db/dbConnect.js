const mongoose = require("mongoose");

module.exports = {
  dbConnect: async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log("MongoDB Connected Successfully");
    } catch (error) {
      console.error("Error Connecting to Database! : " + error);
    }
  },
};
