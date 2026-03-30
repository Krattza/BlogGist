// Connect db here
import mongoose from "mongoose";

async function checkConnection() {
  try {
    const conn = await mongoose.connect("mongodb://localhost:27017/bloggist");
    if (conn) {
      console.log("Database Connected");
    }
  } catch (e) {
    console.log(e);
  }
}
export default checkConnection;
