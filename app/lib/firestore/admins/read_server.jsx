import { doc, getDoc } from "firebase/firestore"
import { db } from "../../firebase";

export const  getAdmin = async({id})=> {
    const data = await getDoc(doc(db,`admins/${id}`));
    
    if (data.exists()){
        return { id: data.id, ...data.data() };
    }else {
        return null;
    }
    
}