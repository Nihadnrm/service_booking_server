const express=require("express")
const services=require("../controls/serviceControler")

const route=express.Router()

route.post("/addservices",services.addservice)
route.get("/getservices",services.getservices)
route.delete("/deleteservices/:id",services.deleteservice)
route.put("/updateservices/:id",services.updateservice)





module.exports=route