import { NextResponse } from "next/server";
import { tasks } from "../data";


export async function DELETE(request : Request , 
    {params} :{params : Promise<{id:string}>}
){
const {id} = await params;
const index = tasks.findIndex(
    (task) => task.id === Number(id)
);
if(index === -1){
    return NextResponse.json(
        {
message:"task not found"
        },
        {
            status:404

        }
    )
}
tasks.splice(index , 1)

  return NextResponse.json({
    message: "Task deleted",
  });
}
