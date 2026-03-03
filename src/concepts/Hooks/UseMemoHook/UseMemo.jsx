import React, { useState } from 'react'
import { useMemo } from 'react';

const UseMemo = () => {
    const [count, setCount] = useState(0);
    const expensiveCalculation=useMemo(() => {
            let result = 0;
            for (let i = 0; i <= 1000000; i++) {
                result += i ;
            }
            return result;
    },[])
    console.log(expensiveCalculation)
  return (
    <div>
      <h2>Use Memo Hook</h2>
      <h1 className='text-6xl'>{count}</h1>
      <button className="bg-blue-500 text-white p-2 rounded" onClick={() => setCount(count + 1)}>Update</button>
    </div>
  )
}

export default UseMemo
