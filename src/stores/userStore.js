import { create } from "zustand"

export const useUserStore = create((set) => {
    return {
        users: [],

        isLoading:false,
        error:null,

        fetchUsers:async()=>{
            set({isLoading: true})
            try{
                const response= await fetch('https://jsonplaceholder.typicode.com/users')
                const data=await response.json()
                set({users: data})
            } catch (error){
                set({ error: error.message})
            } finally{
                set({isLoading: false})
            }
        }
    }
})