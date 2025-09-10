import {useState,useEffect} from "react"
function useIsOnline(){
 const [isOnline, setIsOnline] = useState(false);
 useEffect (()=>{
    const handleonline  = ()=>{
       setIsOnline(true);
    }
    const handleoffline =()=>{
        setIsOnline(false);
    }
    window.addEventListener("online" ,handleonline);
    window.addEventListener("offline",handleoffline);
    return ()=>{
   window.removeEventListener("online",handleonline);
   window.removeEventListener("offline", handleoffline);
    }
 },[]);
 return isOnline;
};
export default useIsOnline;