const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = process.env.MONGODBURI;
export const collections = {
  COURSES: "Courses",
  USERS: "users",
  CART: "cart",
};


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


export const dbConnect =(collection)=>{
    const database=process.env.DB_NAME;
    return client.db(database).collection(collection);
}