import { Router } from "express";
import { getBlogs, createBlogs, getBlogId} from "../controller/blogController"



const router = Router();

router.get("/blogs", getBlogs);
router.get("/blog/:id", getBlogId);
router.post("/blogs", createBlogs);

export default router;

