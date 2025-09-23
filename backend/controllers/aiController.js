import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express";
import axios from 'axios';
import { v2 as cloudinary } from "cloudinary";
import fs from "fs"
import pdf from 'pdf-parse/lib/pdf-parse.js'
import FormData from "form-data"

const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});


export const generateArticle = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, length } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (plan != 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: "Limit Reached. Upgrade to continue." });
        }

        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: length
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
        VALUES (${userId}, ${prompt}, ${content}, 'article')`;

        if(plan != "premium"){
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({success:true, content})

    } catch (error) {
        console.log("this is the error" , error.message);
        res.json({success: false, message: error.message})
    }
}



export const generateBlogTitle = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, length } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (plan != 'premium' && free_usage >= 10) {
            return res.json({ success: false, message: "Limit Reached. Upgrade to continue." });
        }

        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: length,
        });

        const content = response.choices[0].message.content

        await sql`INSERT INTO creations (user_id, prompt, content, type)
        VALUES (${userId}, ${prompt}, ${content}, 'blog-title')`;

        if(plan != "premium"){
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }

        res.json({success:true, content})

    } catch (error) {
        console.log("this is the error" , error.message);
        res.json({success: false, message: error.message})
    }
}


export const generateImage = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { prompt, publish } = req.body;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (plan != 'premium') {
            return res.json({ success: false, message: "Limit Reached. Upgrade to continue." });
        }

        

        const formData = new FormData()
        formData.append('prompt', prompt)

        const {data} = await axios.post("https://clipdrop-api.co/text-to-image/v1", formData, {
            headers: {'x-api-key': process.env.CLIPDROP_API_KEY, ...formData.getHeaders()},
            responseType: "arraybuffer"
        })
        
        const base64Image = `data: image/png;base64, ${Buffer.from(data, 'binary').toString('base64')}`

        const {secure_url} = await cloudinary.uploader.upload(base64Image)
        console.log(secure_url)

        await sql`INSERT INTO creations (user_id, prompt, content, type, publish)
        VALUES (${userId}, ${prompt}, ${secure_url}, 'image', ${publish ?? false})`;

        res.json({success:true, content: secure_url})

    } catch (error) {
        if(error.response){
            console.error("API Error:", error.response.data.toString());
            // Send a user-friendly error message from the API response
            const errorMessage = JSON.parse(error.response.data.toString()).error || "Failed to generate image due to an API error.";
            return res.status(500).json({ success: false, message: errorMessage });
        }
        console.error("Generic Error in generateImage:", error.message);
        return res.status(500).json({ success: false, message: "An internal server error occurred." });
    }
}



export const removeImageBackground = async (req, res) => {
    try {
        const { userId } = req.auth();
        const image = req.file;
        const plan = req.plan;
        const free_usage = req.free_usage;

        if (plan != 'premium') {
            return res.json({ success: false, message: "Limit Reached. Upgrade to continue." });
        }

        

        
        const {secure_url} = await cloudinary.uploader.upload(image.path,{
            transformation: [
                {
                    effect: 'background_removal',
                    background_removal : 'remove_the_background'
                }
            ]
        })
        console.log(secure_url)

        await sql`INSERT INTO creations (user_id, prompt, content, type, publish)
        VALUES (${userId}, 'remove background from the image' , ${secure_url}, 'image',false)`;

        res.json({success:true, content: secure_url})

    } catch (error) {
        console.log("this is the image error: " , error.message);
        res.json({success: false, message: (error.message || "Internal server error") })
    }
}


export const removeImageObject = async (req, res) => {
    try {
        const { userId } = req.auth();
        const  object  = req.body;
        const image = req.file;
        const plan = req.plan;
        

        if (plan != 'premium') {
            return res.json({ success: false, message: "Limit Reached. Upgrade to continue." });
        }

        

        
        const {public_id} = await cloudinary.uploader.upload(image.path)

        console.log(secure_url)

        const imageUrl = cloudinary.url(public_id, {
            transformation: [{
                effect: `gen_remove: ${object}`,
            }],
            resource_type: 'image'
        })

        await sql`INSERT INTO creations (user_id, prompt, content, type, publish)
        VALUES (${userId}, ${`Removed ${object} from image`} , ${imageUrl}, 'image', false)`;

        res.json({success:true, content: imageUrl})

    } catch (error) {
        console.log("this is the image error: " , error.message);
        res.json({success: false, message: (error.message || "Internal server error") })
    }
}

export const resumeReview = async (req, res) => {
    try {
        const { userId } = req.auth();
        const resume = req.file;
        const plan = req.plan;
        

        if (plan != 'premium') {
            return res.json({ success: false, message: "Limit Reached. Upgrade to continue." });
        }

        

       if(resume.size > 5 * 1024 * 1024){
        return res.json({success: false, message: "resume file size exceeds than 5mb"})
       }

       const dataBuffer = fs.readFileSync(resume.path)

       const pdfData = await pdf(dataBuffer)

       const prompt = `Review the following Resume and provide constructive feedback on its strength, weakness and areas for improving strength. Resume Content:\n\n${pdfData.text}`

       const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 1000
        });

        const content = response.choices[0].message.content;

        await sql`INSERT INTO creations (user_id, prompt, content, type, publish)
        VALUES (${userId}, 'Review the uploaded resume' , ${content}, 'resume-review', false)`;


        res.json({success:true, content: content})

    } catch (error) {
        console.log("this is the image error: " , error.message);
        res.json({success: false, message: (error.message || "Internal server error") })
    }
}