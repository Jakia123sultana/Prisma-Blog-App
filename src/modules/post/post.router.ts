import express from "express";
import { PostController } from "./post.controller";
import auth,{ UserRole } from "../../middlewares/auth";


const router = express.Router();

router.post(
    "/",
    auth(UserRole.USER),
    PostController.createPost
)
router.get(
    "/",
    PostController.getAllPost
)

router.get(
    "/:postId",
    PostController.getPostById
)

router.get(
    "/my-posts",

    PostController.getMyPosts
)


export const postRouter = router;