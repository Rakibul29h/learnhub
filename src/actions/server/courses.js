"use server";


import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export const getCourses = async () => {
  const courses = await dbConnect(collections.COURSES).find().toArray();
    return courses.map((course) => ({
    ...course,
    _id: course._id.toString(), 
    createdAt: course.createdAt?.toISOString?.() || null,
  }));
};

export const getSingleCourses = async (id) => {
  try {
    if (!ObjectId.isValid(id)) {
      return null;
    }

    const course = await dbConnect(collections.COURSES).findOne({
      _id: new ObjectId(id),
    });

    if (!course) return null;

    return {
      ...course,
      _id: course._id.toString(),
      createdAt: course.createdAt?.toISOString?.() || null,
    };
  } catch (err) {
    console.error("getSingleCourses error:", err);
    return null;
  }
};

export const postCourse = async (payload) => {
  const {
    title,
    instructor,
    instructor_email,
    category,
    level,
    price,
    originalPrice,
    istructor_name,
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
    instructor_email,
    istructor_name,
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
      insertedId: result.insertedId.toString(), 
    },
  };
};

// get individualCourse id

export const getIndividualsCourses = async (email) => {


  if (!email) {
    return [];
  }
  const query = { instructor_email: email };

  const courses = await dbConnect(collections.COURSES).find(query).toArray();

return courses.map((course) => ({
    ...course,
    _id: course._id.toString(),
  createdAt: course.createdAt?.toISOString?.() || null, 
  }));


};



export const deleteCourse = async (email, courseId) => {
  try {
    if (!email || !courseId) {
      return {
        success: false,
        message: "Email and Course ID are required",
      };
    }

    if (courseId.length !== 24) {
      return {
        success: false,
        message: "Invalid Course ID",
      };
    }

    const query = { _id: new ObjectId(courseId) };

    const course = await dbConnect(collections.COURSES).findOne(query);

    if (!course) {
      return {
        success: false,
        message: "Course not found",
      };
    }

    if (course.instructor_email !== email) {
      return {
        success: false,
        message: "Unauthorized: You cannot delete this course",
      };
    }

    const result = await dbConnect(collections.COURSES).deleteOne(query);

    if (result.deletedCount === 0) {
      return {
        success: false,
        message: "Failed to delete course",
      };
    }

    return {
      success: true,
      message: "Course deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Something went wrong",
    };
  }
};



export const updateCourse = async (email, id, payload) => {
  try {
    if (!email || !id) {
      return { success: false, message: "Invalid request" };
    }

    const course = await dbConnect(collections.COURSES).findOne({
      _id: new ObjectId(id),
    });

    if (!course) {
      return { success: false, message: "Course not found" };
    }

    if (course.instructor_email !== email) {
      return { success: false, message: "Unauthorized" };
    }

    // only update changed fields
    const updatedData = {
      ...course,
      ...payload,
      updatedAt: new Date(),
    };

    await dbConnect(collections.COURSES).updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedData }
    );

    return {
      success: true,
      message: "Course updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Update failed",
    };
  }
};