import mongoose from 'mongoose';

const connectMongo =async () => {
    try {
       await mongoose.connect(process.env.Mongo_DB)
    }
    catch(error){
        console.log(error)
    }
}


export default connectMongo;
