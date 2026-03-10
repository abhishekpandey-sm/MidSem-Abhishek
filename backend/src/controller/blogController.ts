import type { Request, Response } from "express";
import { blogSchema } from "../utils/type";


export const getBlogs = async (req: Request, res: Response) => {
    const blogs = await prisma.blog.findMany({

    })
}

export const getBlogId = async (req: Request, res: Response) => {
    const id = req.params.id
    const blogs = await prisma.blog.findMany({
        where: {id}
    })
}



export const createBlogs = async (req: Request, res: Response) => {
    
}

