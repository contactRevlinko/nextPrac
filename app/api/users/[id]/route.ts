import { NextResponse } from "next/server";
let users = [
    {id:1 , name :"astha" , city:"surat"},
    {id:2 , name :"urmik" , city:"mumbai"},
    {id:3 , name :"aeshvi" , city:"navsari"},
    {id:4 , name :"urvesh" , city:"dang"}

]
    export async function GET(
        request:Request , 
        {params} : {params : Promise<{id:string}>}
    ){
        const {id} = await params;
        const user = users.find((u) => u.id === Number(id) )
    return NextResponse.json(user)
    }

    export async function PUT (
        request:Request,
        {params} :{params :Promise<{id:string}>}
    ){
        const {id} = await params;
        const body = await request.json();
        console.log(id , "id")
       users = users.map((u) => u.id === Number(id) ?  {...u , ...body} : u) 
         return NextResponse.json({
    message: "User Updated",
  });
    } 


    export async function DELETE(
        request :Request,
        {params} :{params : Promise<{id:string}>}

        
    ){
        const {id} = await params;
        users = users.filter((u) => u.id !== Number(id) )
        return NextResponse.json(   "user deleted successfully" )
    }