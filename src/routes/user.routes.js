import { Router } from "express"
const router = Router()

import {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    changeCurrentPassword,
    generateAccessAndRefreshTokens

} from "../controllers/user.controller.js"
import { verifyJwt } from "../middleware/auth.middleware.js"


router.route("/register").post(registerUser)

router.route("/login").post(loginUser)
router.route("/refresh-token").post(refreshAccessToken)

router.post("/generateAccessAndRefreshTokens", generateAccessAndRefreshTokens);
router.route("/logout").post(verifyJwt, logoutUser)
router.route("/change-password").post(verifyJwt, changeCurrentPassword)

export default router