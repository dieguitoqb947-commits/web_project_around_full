import type {Request, Response} from "express"
import User from "../models/user.js"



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
    const user = await User.findById(req.user?._id)

    if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
    }

    res.status(200).json({success: true, data: user, error: null})
}

export const updateUser = async (req: Request, res: Response) => {
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {name: req.body.name, about: req.body.about},
        {new: true, runValidators: true}
    )

    if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
    }

    res.status(200).json({success: true, data: user, error: null})
}

export const updateAvatar = async (req: Request, res: Response) => {
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {avatar: req.body.avatar},
        {new: true, runValidators: true}
    )

    if(!user) {
        throw Object.assign(new Error("El usuario no existe"), {statusCode: 404})
    }

    res.status(200).json({success: true, data: user, error: null})
}

export const createUser = async (req: Request, res: Response) => {
    const {name, about, avatar} = req.body as {name: string, about: string, avatar: string}

    const user = await User.create({name, about, avatar})
    res.status(201).json({success: true, data: user, error: null})
}
