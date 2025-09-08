
import { redirect } from "next/navigation";


const DeleteUserPage = async({params}:{params:{id:string}}) => {

const response = await fetch(`http://localhost:3000/api/user/${params.id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    
    });
    console.log(response);
   console.log("User Deleted successfully!")
   redirect('/user')

}
  
export default DeleteUserPage;
