import connectMongo from "../../../utils/connectMongo";
import PostModels from "../../../models/PostModels";

export async function GET (){
    try{
        await connectMongo()
    const posts = await PostModels.find({})
    return Response.json(posts)
    }
    catch(error){
        return Response.json({message: "Failed to fetch data", error: error.message})
    }
}