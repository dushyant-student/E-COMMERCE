import { collection, doc, getDoc, getDocs } from "firebase/firestore"
import { db } from "../../firebase";

export const  getBrand = async({id})=> {
    const data = await getDoc(doc(db,`brands/${id}`));
    if (data.exists()){
        return { id: data.id, ...data.data() };
    }else {
        return null;
    }
    
}



export const  getFooterBrands = async()=> {
     
    const snapshot = await getDocs(
         
          collection(db, "brands"),
        
      );
    
      return snapshot.docs.map((snap) =>{
        const data = snap?.data();
        return{
            ...data ,
                id: snap.id,
                timestampCreate: data.timestampCreate?.toDate().toISOString() || null,
            }
      });
    
}

