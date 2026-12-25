import config from "../config/config.js";
import jwt from "jsonwebtoken"

export function createAcessToken({userID,role}){
    const accessToken = jwt.sign({
        userID,role
    },config.ACCESS_TOKEN,{expiresIn:"15Min"})   
    return accessToken
}

export function readAccessToken(accessToken){
    return jwt.verify(accessToken,config.ACCESS_TOKEN)
}

export function createRefreshToken({userID,role}){
    const refreshToken = jwt.sign({
        userID,role
    },config.REFRESH_TOKEN,{expiresIn:"7Days"})
    return refreshToken
}

export function readRefreshToken(refreshToken){
    return jwt.verify(refreshToken,config.REFRESH_TOKEN)
}