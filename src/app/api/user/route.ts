import prisma from "@/src/lib/prisma";


export async function GET() {
    const users=await prisma.users.findMany();
    return Response.json(users)
    
}

export async function POST(request:Request) {
    const body=await request.json();
    const {name, email}=body;
    const user=await prisma.users.create({
        data:{name, email}
    })
    return Response.json(user, {status:201})
    
}