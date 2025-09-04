import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User }  from "../models/user.model.js";
import { uploadOnCloudinary }  from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler( async(req , res) =>{
     // get user details from frontend/postman

      const { fullname , email , username , password} = req.body
      console.log("email :" , email);

      if(
          [fullname , email , username , password].some((field)=>
              !field || field.trim() === "")
      ){
          throw new ApiError(400 , "all fields are requied")

      }
       const existeduser = User.findOne({$or: [{email} , {username}]})

       if(existeduser){
          throw new ApiError(409 , "user with username or email already exist")
       }

       const avtarLocalpath =  req.files?.avatar[0]?.path
       const coverImagepath  = req.files?.coverImage[0]?.path;
         if(!avtarLocalpath){
          throw new ApiError(400 , "avtar is required")
         }

         // upolad on cloudnary

         const avtar = await uploadOnCloudinary(avtarLocalpath)
         const coverImage = await uploadOnCloudinary(coverImagepath)

         if(!avtar){
          throw new ApiError(400 , "avtar is required")
         }

        const user = await User.create({
          fullname,
          avtar:avtar.url,
          coverImage:coverImage?.url || "",
          email,
          username: username.toLowerCase(),
          password

         })

         const createduser = await User.findById(user._id).select("-password -refreshToken -watchHistory -__v")

         if(!createduser){
          throw new ApiError(500 , "something went wrong , please try again later")

         }

         return res.status(201).json(new ApiResponse(200 , "user created succesfully" , createduser))





         


      
     // validation check
     ////if already exit : username , email
     // check for images compulsary avtar if yes upload thrm to cloudnary,avtar
     //create user object , create entry in db
     //remove passward and refresh token fron res
     // check for user creation 
     //return res

})




export {registerUser}