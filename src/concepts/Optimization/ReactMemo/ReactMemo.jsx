import React, { useState } from 'react'
import Child from './Child'

const ReactMemo = () => {
const [count, setCount] = useState(0)
console.log("parent")


  return (
    <div>
        <h3>React Memo</h3>
        <p>{count}</p>
        <button className="p-3 border bg-blue-700 text-amber-50 cursor-pointer" onClick={()=>setCount(count+1)}>Update</button>
        <hr />
      <Child name = "leela"/> 
      {/* if we use React.memo in child component then it will not re-render when parent component re-render but if we don't use React.memo then it will re-render when parent component re-render */}
      {/* // if we pass props to child component then it will re-render when parent component re-render because props is changing but if we use React.memo in child component then it will not re-render when parent component re-render because props is not changing */}
      
      {/* <Child name = {count}/> */}
    </div>
  )
}

export default ReactMemo
