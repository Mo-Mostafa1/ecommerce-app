import { createContext, useEffect, useState } from "react";

export let UserContext=createContext()

export default function UserContextProvider(props){

    let [isLogin ,setLogin]=useState(null)
    useEffect(()=>{
        if(localStorage.getItem('userToken')!==null){
            setLogin(localStorage.getItem('userToken'))
        }
    },[])


    return <UserContext.Provider value={{isLogin, setLogin}}>
    {props.children}
    </UserContext.Provider>


}
