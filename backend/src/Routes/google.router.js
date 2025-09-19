import {Router} from "express"
import generateText from "../controllers/generatetext.js";

const router = Router();

router.post("/generate",generateText)

export default router;