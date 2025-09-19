import {GoogleGenerativeAI} from "@google/generative-ai"
import "dotenv/config";

const genai = new GoogleGenerativeAI(process.env.API_KEY);
const model = genai.getGenerativeModel({model: "gemini-1.5-flash"});

//config fro text gen

const generationConfig ={
    temperature:1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType:"text/plain"
};

const generateText = async(req,res)=>{
  try{
    const {prompt}=req.body;
    if(!prompt){
        return res.status(400).json({success:false,message:"plese provide a prompt"})
    }
    const chatSessions = model.startChat({ generationConfig,  history: [] }); // history for conversation past prompt
    const result = await chatSessions.sendMessage(prompt);
    const responseText = result.response.text();
    res.status(200).json({response:responseText});

  }catch(err){
    console.error("the error is "+err);
  }
}

export default generateText;