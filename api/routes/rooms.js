import express from "express"
import { verifyAdmin } from "../utils/VerifyToken.js"
import { createRoom,updateRoom,deleteRoom,getRoom,getallRooms, updateRoomAvaliablity,getEveryRoom} from "../Controllers/roomcontroller.js"
const router=express.Router()
router.post("/:hotelid",verifyAdmin,createRoom)
router.patch("/:roomid",verifyAdmin,updateRoom)
router.patch("/availabilty/:id",updateRoomAvaliablity)
router.delete("/:roomid/:hotelid",verifyAdmin,deleteRoom)
router.get("/:roomid/:hotelid",getRoom)
router.get("/:hotelid",getallRooms)
router.get("/",verifyAdmin,getEveryRoom)
export default router
