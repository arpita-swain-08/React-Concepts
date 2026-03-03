import { useState } from "react"

const UseStateHook = () =>{
    const [count,setCount] = useState(0)
    

    const updateCount = () =>{
        setCount(count+1)
    }
    
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={updateCount}>count</button>
        </div>
    )
}

export default UseStateHook