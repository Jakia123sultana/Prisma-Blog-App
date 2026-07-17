import type { Request, Response } from "express";

import { PostStatus } from "../../../generated/prisma/enums";
import paginationSortingHelper from "../../helpers/paginationSortingHelper";
import { CommentService } from "./comment.services";

const createComment = async (req: Request, res: Response) => {
    try {
        const user = req.user;
         console.log(user)
        req.body.authorId = user?.id;
        const result = await CommentService.createComment(req.body)
        res.status(201).json(result)
    } catch (e) {
        res.status(400).json({
            error: "Comment creation failed",
            details: e
        })
    }
}
   

const getCommentById = async (req: Request, res: Response) => {
    try {
        const { commentId } = req.params
        const result = await CommentService.getCommentById(commentId as string)
        res.status(200).json(result)
    } catch (e) {
        res.status(400).json({
            error: "Comment fetched failed",
            details: e
        })
    }
}


const getCommentsByAuthor = async (req: Request, res: Response) => {
    try {
        const { authorId } = req.params
        const result = await CommentService.getCommentsByAuthor(authorId as string)
        res.status(200).json(result)
    } catch (e) {
        res.status(400).json({
            error: "Comment fetched failed",
            details: e
        })
    }
}


export const CommentController = {
    createComment,
    getCommentById,
    getCommentsByAuthor,
    
   
}