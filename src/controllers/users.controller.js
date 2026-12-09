import {User} from "../models/users.model.js";

const getUsers  = async(req,res,next)=>{
    try{
        const users = await User.find();
        if(!users){
            return res.status(404).json({
                success: false,
                message:"no users available"
            })
        }
        res.status(200).json({
            success:true,
            data: users
        })
    }catch(e){
        next(e);
    }
}

const createUser = async(req,res,next)=>{
    try{
        const {name,email,password,bio=""} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"missing required field"
            })
        }
        const userAlreadyExist = await user.findOne({email});
        if(userAlreadyExist){
            return res.status(400).json({
                success:false,
                message:"User with the email already exists"
            })
        }
        if(password.trim().length<8){
            return res.status(400).json({
                success:false,
                message:"password must atleast be 8 character"
            })
        }
    const user = await User.create({
        name,
        email,
        password:password.trim(), 
        bio, 
        ...(req.files?.avatar?.[0] && {avatar:`storage/uploads/${req.files?.avatar?.[0]?.filename}`}), 
        ...(req.files?.cover_image?.[0] && {cover_image: `storage/uploads/${req.files?.cover_image?.[0]?.filename}`})
    })
    res.status(201).json({
        success:true,
        data:user
    });
    }catch(e){
        next(e);
    }
}

const updateUser = async(req,res,next)=>{

}

export {getUsers,createUser};