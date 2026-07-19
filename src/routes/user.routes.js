import { Router } from "express"
const router = Router()

import {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    changeCurrentPassword
} from "../controllers/user.controller.js"
import { verifyJwt } from "../middleware/auth.middleware.js"
import { upload } from "../middleware/multer.middleware.js"


router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        }, 
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser
)

router.route("/login").post(loginUser)
router.route("/refresh-token").post(refreshAccessToken)


router.route("/logout").post(verifyJwt, logoutUser)
router.route("/change-password").post(verifyJwt, changeCurrentPassword)

export default router