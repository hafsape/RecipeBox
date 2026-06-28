import CommonAPI from "./CommonAPI"
    
    const serverURL="http://localhost:3000"
   
    export const addRecipeAPI=async (data)=>{
        return await CommonAPI("POST",`${serverURL}/recipes`,data)
    }
  
    export const getAllRecipeAPI=async ()=>{
        return await CommonAPI("GET",`${serverURL}/recipes`,"")
    }
  
    export const getAPurticularRecipeAPI=async (id)=>{
        return await CommonAPI("GET",`${serverURL}/recipes/${id}`,"")
    }
   
     export const updateRecipeAPI=async (id,data)=>{
        return await CommonAPI("PUT",`${serverURL}/recipes/${id}`,data)
    }
   
    export const deleteRecipeAPI=async (id)=>{
        return await CommonAPI("DELETE",`${serverURL}/recipes/${id}`,"")
    }