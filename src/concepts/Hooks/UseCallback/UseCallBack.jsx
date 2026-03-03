import React, { useCallback, useState } from 'react'
import Child from './Child'

const UseCallBack = () => {
    const [count, setCount] = useState(0)
    console.log("parent")

    const deleteUser = useCallback(()=>{
        console.log("user deleted")
    }, [])
  return (
    <div>
      <h2>Use Callback Hook</h2>
      <h1 className='text-6xl'>{count}</h1>
      <button className="bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600" onClick={() => setCount(count + 1)}>Update</button>
      <hr />
      <Child data = {deleteUser}/>
    </div>
  )
}

export default UseCallBack
