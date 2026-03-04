import express from "express"
import { verifyToken, verifyUser ,verifyAdmin} from "../utils/VerifyToken.js"
import { updateUser,deleteUser,getUser,getAllUsers } from "../Controllers/usercontroller.js"
const router=express.Router()
router.get("/checkauthentication",verifyToken,(req,res,next)=>{
    res.send("You are authenticated")
})
router.get("/checkuser/:id",verifyUser,(req,res,next)=>{
    res.send("You are authorized")
})
router.get("/checkadmin/:id",verifyAdmin,(req,res,next)=>{
    res.send("You are admin")
})
router.patch('/:id',verifyUser,updateUser)
router.delete('/:id',verifyUser,deleteUser)
router.get('/:id',verifyAdmin,getUser)
router.get('/',verifyAdmin,getAllUsers)

export default router
