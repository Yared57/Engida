import express from "express"
import { verifyAdmin } from "../utils/VerifyToken.js"
import { updateHotel,createHotel,deleteHotel,getHotel,getAllHotels, getbyTags, countbycities,countbytype} from "../Controllers/hotelcontroller.js"
const router=express.Router()
router.get('/getbytype',getHotel)
router.get('/getbycity',getHotel)
router.get('/getbytags',getbyTags)
router.get('/countbycities',countbycities)
router.get('/countbytype',countbytype)
router.post('/',createHotel)
router.patch('/:id',verifyAdmin,updateHotel)
router.delete('/:id',verifyAdmin,deleteHotel)
router.get('/:id',getHotel)
router.get('/',getAllHotels)



export default router
