import express from "express";
import { auth } from "../middlewares/auth.js";
import { generateArticle, generateBlogTitles, removeImageBackground,resumeReview } from "../controllers/aiController.js";
import { upload } from "../configs/multer.js";
import { createAI } from "../controllers/aiController.js";


const aiRouter = express.Router();

aiRouter.post("/create", auth, createAI);


aiRouter.post('/generate-article', auth, generateArticle);
aiRouter.post('/generate-blog-title', auth, generateBlogTitles);
aiRouter.post('/remove-image-background', upload.single('image'),auth, removeImageBackground);
aiRouter.post('/resume-review', upload.single('resume'),auth, resumeReview);



export default aiRouter;