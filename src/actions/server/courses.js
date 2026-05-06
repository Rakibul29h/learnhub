"use server";


import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export const getCourses = async () => {
  const courses = await dbConnect(collections.COURSES).find().toArray();
  return courses;
};

export const getSingleCourses = async (id) => {
  if (id.length != 24) {
    return {};
  }
  const query = { _id: new ObjectId(id) };

  const course = await dbConnect(collections.COURSES).findOne(query);

  return { ...course, _id: course._id.toString() } || {};
};

export const postCourse = async (payload) => {
  const {
    title,
    instructor,
    category,
    level,
    price,
    originalPrice,
    duration,
    description,
    image,
    learningPoints,
    rating,
    reviews,
    students,
    status,
  } = payload;

  if (!title || !image) {
    return {
      success: false,
      message: "Title and image are required",
    };
  }

  const newCourse = {
    title,
    instructor,
    category,
    level,
    price,
    originalPrice,
    duration,
    description,
    image,
    learningPoints,
    rating,
    reviews,
    students,
    status,
    createdAt: new Date(),
  };

  const result = await dbConnect(collections.COURSES).insertOne(newCourse);

 return {
    success: true,
    data: {
      insertedId: result.insertedId.toString(), // ✅ FIX
    },
  };
};
export const getIndividualsCourses = async (email) => {


  if (!email) {
    return {};
  }
  const query = { instructor  };

  const course = await dbConnect(collections.COURSES).findOne(query);

  return { ...course, _id: course._id.toString() } || {};

 return {
    success: true,
    data: {
      insertedId: result.insertedId.toString(), // ✅ FIX
    },
  };
};