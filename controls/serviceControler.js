const services = require("../models/servicemodal")


exports.addservice = async (req, res) => {

    try {
        const { customerName, email, service, bookingDate, status, amount } = req.body

        const existing = await services.findOne({ email })
        if (existing) {
            res.status(400).json("customer already exists")

        }
        else {
            const newService = new services({ customerName, email, service, bookingDate, status, amount })
            await newService.save()
           
            res.status(200).json(newService)

        }
    } catch (e) {
        console.log(e);

        res.status(400).json(e)
        }
}

exports.getservices = async (req, res) => {
    try{
       const response=await services.find()
    res.status(200).json(response)
    } catch(e){
        console.log(e);
         res.status(400).json(e)
    }
   
}

exports.deleteservice=async(req,res)=>{
    try{
    const {id}=req.params
  const response=await services.findByIdAndDelete(id)
  res.status(200).json(response)
    }catch(e){
        console.log(e);
        res.status(400).json(e)
    }
  

}   

exports.updateservice=async(req,res)=>{
    try{
      const {id}=req.params
    const {customerName,email,service,bookingDate,status,amount}=req.body
    const response=await services.findByIdAndUpdate(id,{customerName,email,service,bookingDate,status,amount})
    res.status(200).json(response)
    } catch(e){
        console.log(e);
        res.status(400).json(e)
    }
    

}

