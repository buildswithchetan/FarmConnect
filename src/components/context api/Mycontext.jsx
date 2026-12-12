import { Children, createContext, useContext, useState } from "react";

const Mycontext = createContext();



const MycontextProvider = ({Children}) =>{

    const [count, setcount]= useState()

    const value = {

        count,
        setcount
    }
    
    return(
        <Mycontext.Provider value={setcount}>
            {Children}
        </Mycontext.Provider>
    )
}




const usemycontext = ()=>{

    return useContext(Mycontext)
}





export {MycontextProvider , usemycontext}