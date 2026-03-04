import express from "express"
import { verifyAdmin } from "../utils/VerifyToken.js"
import { updateHotel,createHotel,deleteHotel,getHotel,getAllHotels } from "../Controllers/hotelcontroller.js"
const router=express.Router()
router.post('/',createHotel)
router.patch('/:id',verifyAdmin,updateHotel)
router.delete('/:id',verifyAdmin,deleteHotel)
router.get('/:id',getHotel)
router.get('/',getAllHotels)

export default router
