import OpenAI from "openai";
import sql from "../configs/db.js"
import { clerkClient } from "@clerk/express";
import axios from "axios";
import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs'
import pdf from 'pdf-parse'


const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiKey: "GEMINI_API_KEY",
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});


export const createAI = (req, res) => {
  console.log("User Plan:", req.plan);
  console.log("Free Usage Left:", req.free_usage);

  res.json({
    success: true,
    plan: req.plan,
    free_usage: req.free_usage
  });
};



export const generateArticle = async(req, res)=>{
    try {
        const {userId} = req.auth();
        const {prompt, length} = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (plan !== 'advanced' && free_usage >= 10) {
            return res.json({success: false, messsage: "Limited reached.Upgrade to continue."})
            
        }

        const response = await AI.chat.completions.create({
    model: "gemini-2.0-flash",
    messages: [
      {role: "user",
      content: prompt,
    
    }
],
    temperature: 0.7,
    max_tokens: length,
},

);

const content = response.choices[0].message.content

await sql` INSERT INTO creations (user_id, prompt, content, type)
VALUES (${userId}, ${prompt}, ${content}, 'article')`;

if (plan !== 'advanced') {
    await clerkClient.users.updateUserMetadata(userId,{
        privateMetadata:{
            free_usage: free_usage + 1
        }
    }) 
}

res.json({success: true, content})

    } catch (error) {
        console.log(error.message);
         res.json({success: false, message: error.message})
        
    }
}


export const generateBlogTitles = async(req, res)=>{
    try {
        const {userId} = req.auth();
        const {prompt} = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (plan !== 'premium' && free_usage >= 10) {
            return res.json({success: false, messsage: "Limited reached.Upgrade to continue."})
            
        }

        const response = await AI.chat.completions.create({
    model: "gemini-2.0-flash",
    messages: [{role: "user", content: prompt, }],
    temperature: 0.7,
    max_tokens: 100,
});

const content = response.choices[0].message.content

await sql` INSERT INTO creations (user_id, prompt, content, type)
VALUES (${userId}, ${prompt}, ${content}, 'blog-title')`;

if (plan !== 'advanced') {
    await clerkClient.users.updateUserMetadata(userId,{
        privateMetadata:{
            free_usage: free_usage + 1
        }
    }) 
}

res.json({success: true, content})
  
    } catch (error) {
        console.log(error.message);
         res.json({success: false, message: error.message})
        
    }
}


export const removeImageBackground  = async(req, res)=>{
    try {
        const {userId} = req.auth();
        const image = req.file;
        const plan = req.plan;

        if (plan !== 'business' ) {
            return res.json({success: false, messsage: "This feature is only available for business subscriptions."})
            
        }

        const {secure_url} = await cloudinary.uploader.upload(image.path, {
            transformation: [
                {
                    effect: 'background_removal',
                    background_removal: 'remove_the_background'
                }
            ]
        })


await sql`
  INSERT INTO creations (user_id, prompt, content, type)
  VALUES (${userId}, 'remove background from image', ${secure_url}, 'image')
`;

res.json({success: true, content: secure_url})

    } catch (error) {
        console.log(error.message);
         res.json({success: false, message: error.message})
        
    }
}


export const resumeReview  = async(req, res)=>{
    try {
        const {userId} = req.auth();
        const {resume} = req.file;
        const plan = req.plan;

        if (plan !== 'advanced' ) {
            return res.json({success: false, messsage: "This feature is only available for advanced subscriptions."})
            
        }
     
        if(resume.size > 5 * 1024 * 1024){
            return res.json({success: false, messsage: "File size exceeds the 5MB limit."})
        }

        const dataBuffer = fs.readFileSync(resume.path);
        const pdfData = await pdf(dataBuffer) 

        const prompt = `Review my resume and suggest improvements.
         Here is the content:\n\n${pdfData.text}`

          const response = await AI.chat.completions.create({
    model: "gemini-2.0-flash",
    messages: [{role: "user", content: prompt, }],
    temperature: 0.7,
    max_tokens: 1000,
});

const content = response.choices[0].message.content


      await sql`
  INSERT INTO creations (user_id, prompt, content, type)
  VALUES (${userId}, 'Review the uploaded resume', ${content}, 'resume-review')
`;

      res.json({success: true, content})

    } catch (error) {
        console.log(error.message);
         res.json({success: false, message: error.message})
        
    }
}