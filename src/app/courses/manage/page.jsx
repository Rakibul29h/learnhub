import { getIndividualsCourses } from "@/actions/server/courses";
import ManageCoursePageClient from "@/components/ManageCoursePageClient";
import { cookies } from "next/headers";


export default async function ManageCoursesPage() {
  const cookieStore= await cookies()
  const email= cookieStore.get("userEmail")?.value;

const courses= await getIndividualsCourses(email);





  return (
   <ManageCoursePageClient initialCourses ={courses} userEmail={email}>

   </ManageCoursePageClient>
  );
}
