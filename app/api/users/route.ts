import { NextResponse } from "next/server"

let users = [
    {id:1 , name :"astha" , city:"surat"},
    {id:2 , name :"urmik" , city:"mumbai"},
    {id:3 , name :"aeshvi" , city:"navsari"},
    {id:4 , name :"urvesh" , city:"dang"}

]

export async function GET (){
    return NextResponse.json(users)
}

export async function POST (request :Request){
    const body = await request.json()
    const newUser = {
        id:users.length+1,
...body
    }
    users.push(newUser)
    return NextResponse.json(newUser,{status:201})
}