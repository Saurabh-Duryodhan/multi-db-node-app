import mongoose from "mongoose";

async function connection(url) {
  try {
    const conn = await mongoose.connect(url);
    if (conn) {
      console.log("✅ connected to mongodb");
    }
    return true;
  } catch (error) {
    console.log("error: ", error?.message);
    throw new Error(error?.message);
  }
}

export { connection };
