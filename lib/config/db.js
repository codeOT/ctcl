import userModel from "@lib/models/userModel";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const MONGODB_URI = process.env.MONGODB_URI;

const connectDB = async () => {
  const connectionState = mongoose.connection.readyState;

  if (connectionState === 1) {
    console.log("Already Connected");
    return;
  }

  if (connectionState === 2) {
    console.log("Connecting...");
    return;
  }

  try {
    mongoose.connect(MONGODB_URI, { autoIndex: true }).then(() => {
      console.log("Connected");
      (async () => {
        try {
          const salt = await bcrypt.genSalt(10);
          const encryptedPass = await bcrypt.hash("nenang1", salt);

          await userModel.updateOne(
            { "personal_info.email": "nenang@cardinaltorch.com" },
            {
              $set: {
                "personal_info.first_name": "Nenang",
                "personal_info.last_name": "Admin",
                "personal_info.email": "nenang@cardinaltorch.com",
                "personal_info.password": encryptedPass,
                "account_info.type": "admin",
                "account_info.default_pass": false,
                disabled: false,
              },
            },
            { upsert: true }
          );

          console.log(
            "__________________________________________________________________"
          );
          console.log("DEFAULT ADMIN ACCOUNT READY");
          console.log(
            "__________________________________________________________________"
          );
        } catch (err) {
          console.log(err);
        }
      })();
    });
  } catch (error) {
    console.log("Error in connecting to database", error);
    throw new Error("Error connecting to database");
  }
};

export default connectDB;
