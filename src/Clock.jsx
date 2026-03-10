import { useEffect } from "react"
import { useState } from "react"

const Clock = ( {color} ) => {

    const [time, setTime] = useState(new Date() )

    useEffect(() => {
      const timer = setInterval(()=>{
        setTime(new Date())
      }, 1000)
    
      return () => {
        clearInterval(timer)
      }
    }, [])
    

    return (
        <div
            style={{border:"1px solid black", padding:"10px", width: "200px", borderRadius: "20px", marginLeft: "50px", display:"flex", justifyContent:"center", alignItems:"center" ,backgroundColor: `${color}` }}
        >
            <h1>{time.toLocaleTimeString()}</h1>
        </div>
    )
}
export default Clock

// import React, { useState, useEffect } from "react";

// function Clock() {
//   const [time, setTime] = useState(new Date());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTime(new Date());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div>
//       <h1>{time.toLocaleTimeString()}</h1>
//     </div>
//   );
// }

// export default Clock;