"use server";
import { collections, dbConnect } from "@/lib/dbConnect";


export const postUser = async (payload) => {
  const { email, name,photoURL } = payload;

  const isExist = await dbConnect(collections.USERS).findOne({ email });
  if (isExist) {
     return {
      success: true,
      message: "User already exists",
    };
  }
  const newUser = {
    photoURL,
    name,
    email,
    createdAt: new Date(),
  };

  const result = await dbConnect(collections.USERS).insertOne(newUser);
  return { success: true };
};
