import connectMongo from "../../../../utils/connectMongo";
import PostModels from "../../../../models/PostModels"; 

export async function GET (req, {params}){
    try{
        await connectMongo()
    const posts = await PostModels.findById(params.id)
    return Response.json(posts)
    }
    catch(error){
        return Response.json({message: "Failed to fetch data", error: error.message})
    }
}   