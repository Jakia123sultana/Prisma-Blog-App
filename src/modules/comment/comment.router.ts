import express from "express";

import auth,{ UserRole } from "../../middlewares/auth";
import { CommentController } from "./comment.controller";


const router = express.Router();
router.post(
    "/",
     auth(UserRole.USER, UserRole.ADMIN),
     CommentController.createComment
)


router.get(
    "/author/:authorId",
    CommentController.getCommentsByAuthor
)
router.get(
    "/:commentId",
    CommentController.getCommentById
)

export const commentRouter = router;