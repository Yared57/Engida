import express from "express"
import { verifyAdmin } from "../utils/VerifyToken.js"
import { createRoom,updateRoom,deleteRoom,getRoom,getallRooms } from "../Controllers/roomcontroller.js"
const router=express.Router()
router.post("/:hotelid",verifyAdmin,createRoom)
router.patch("/:roomid",verifyAdmin,updateRoom)
router.delete("/:roomid/:hotelid",verifyAdmin,deleteRoom)
router.get("/:roomid/:hotelid",getRoom)
router.get("/:hotelid",getallRooms)
export default router
