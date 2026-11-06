import type {Request, Response} from "express"
import User from "../models/user.js"
import bcrypt from "bcryptjs"
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';



export const getUsers = async (req: Request, res: Response) => {
    const users = await User.find({})
    res.status(200).json({success: true, data: users, error: null})

}

  export const getUserById = async (req: Request, res: Response) =>{
      const user = await User.findById(req.params.id)

        if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
      }

      res.status(200).json({success: true, data: user, error: null})

}

export const getCurrentUser = async (req: Request, res: Response) => {
    const user = await User.findById(req.user?.userId)

    if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
    }

    res.status(200).json({
      success: true,
      data: {
        userId: user._id,
        email: user.email,
        name: user.name,
        about: user.about,
        avatar: user.avatar
      },
      error: null
    })
}

export const updateUser = async (req: Request, res: Response) => {
    const user = await User.findByIdAndUpdate(
        req.user?.userId,
        {name: req.body.name, about: req.body.about},
        {new: true, runValidators: true}
    )

    if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
    }

    res.status(200).json({
      success: true,
      data: {
        userId: user._id,
        email: user.email,
        name: user.name,
        about: user.about,
        avatar: user.avatar
      },
      error: null
    })
}

export const updateAvatar = async (req: Request, res: Response) => {
    const user = await User.findByIdAndUpdate(
        req.user?.userId,
        {avatar: req.body.avatar},
        {new: true, runValidators: true}
    )

    if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
    }

    res.status(200).json({
      success: true,
      data: {
        userId: user._id,
        email: user.email,
        name: user.name,
        about: user.about,
        avatar: user.avatar
      },
      error: null
    })
}

export const createUser = async (req: Request, res: Response) => {
    const {name, about, avatar, email, password} = req.body as {name: string, about: string, avatar: string, email: string, password: string}

    if(!email || !password){
      res.status(400).json({
          success: false,
          data: null,
          error: { message: "El correo y contraseña son necesarios para registrarse"}
      })
      return;
    }

    if(password.length < 8){
      res.status(400).json({
         success: false,
         data: null,
         error: { message: " La contraseña debe tener al menos 8 caracteres"}
      })
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    try{
      const user = await User.create({name, about, avatar, email, password: hashedPassword})
      res.status(201).json({
        success: true,
        data:{ userId: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar },
        error: null
      })
    }catch(err: unknown){
      if( err instanceof mongoose.mongo.MongoServerError && err.code === 11000){
        res.status(409).json({
          success: false,
          data: null,
          error: { message: "El correo ya está en uso"}
        })
        return;
      }
      throw err;
    }
}

export const login = async (req: Request, res: Response) => {
    const{ email, password } = req.body as {email: string, password: string}

    if(!email || !password){
      res.status(400).json({
        success: false,
        data: null,
        error: { message: "El correo y contraseña son necesarios para iniciar sesión"}
      })
      return;
    }

    const user = await User.findOne({ email })
    if(!user){
      res.status(401).json({
        success: false,
        data: null,
        error: { message: "Credenciales inválidas"}
      })
      return;
    }

    const isValidPassword = await bcrypt.compare(password, user.password)
    if(!isValidPassword){
      res.status(401).json({
        success: false,
        data: null,
        error: { message: "Credenciales inválidas"}
      })
      return;
    }

    const token = jwt.sign({ userId: user._id}, process.env.JWT_SECRET!, { expiresIn:"7d" })
    res.status(200).json({
      success: true,
      data: {
        token,
        user: {
          userId: user._id,
          email: user.email,
          name: user.name,
          about: user.about,
          avatar: user.avatar
        }

      },
      error: null
    })
}
