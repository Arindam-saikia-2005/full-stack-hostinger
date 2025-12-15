import { useEffect, useState } from "react"


const URL = `http://localhost:4000`

export default function Home() {
 
   const [message,setMessage] = useState("");

   useEffect(() => {
    fetch(`${URL}/api/message`,{
      method:"GET"
    }).then((res) => res.json())
    .then((data) =>  setMessage(data.message))
    .catch((err:any)=> console.log(err.message))
   },[])

   return (
    <div className="flex items-ce">
       <h1 className="text-3xl font-mono">{message}</h1>
    </div>
   )
}