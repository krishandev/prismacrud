import prisma from "@/src/lib/prisma";

export async function PUT(req:Request, {params}:{params:{uid:string}}) {
    const {uid}=params;
    const body=await req.json();

    const user=await prisma.users.update({
        where:{id:uid},
        data:{
            name:body.name,
            email:body.email
        }
    })
    return Response.json(user);
    
}

export async function DELETE(req:Request, {params}:{params:{uid:string}}) {
    const {uid}=params;
    await prisma.users.delete({
        where:{id:uid}
    })
    //return new Response(null, {status:204})
    return new Response(
    JSON.stringify({ message: "User deleted successfully" }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

export async function GET(req:Request, {params}:{params:{uid:string}}) {
    const user=await prisma.users.findUnique({
        where:{id:params.uid}
    });
    return Response.json(user);
    
}