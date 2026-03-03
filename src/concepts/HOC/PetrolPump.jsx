import React from 'react'
import "/src/index.css"

const PetrolPump = ({children}) => {
  return (
    <div className='w-full h-16 bg-amber-500 text-white'>
        {
            children
        }
      
    </div>
  )
}

export default PetrolPump
