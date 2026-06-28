import commonAPI from "./commonAPI"
    
    const serverURL="http://localhost:3000"
   
    export const addRecipeAPI=async (data)=>{
        return await commonAPI("POST",`${serverURL}/recipes`,data)
    }
  
    export const getAllRecipeAPI=async ()=>{
        return await commonAPI("GET",`${serverURL}/recipes`,"")
    }
  
    export const getAPurticularRecipeAPI=async (id)=>{
        return await commonAPI("GET",`${serverURL}/recipes/${id}`,"")
    }
   
     export const updateRecipeAPI=async (id,data)=>{
        return await commonAPI("PUT",`${serverURL}/recipes/${id}`,data)
    }
   
    export const deleteRecipeAPI=async (id)=>{
        return await commonAPI("DELETE",`${serverURL}/recipes/${id}`,"")
    }