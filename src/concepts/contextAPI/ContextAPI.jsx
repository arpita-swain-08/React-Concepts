import React, { createContext } from 'react'
import C1 from './C1'
import A1 from './A1.JSX'


export const GlobalState = createContext()

const ContextAPI = () => {
    const data = {
        username : "Arpita",
        message : "Good Morning"
    }
  return (
    <div>
       <GlobalState.Provider value={data}>
        <C1/>
       <A1/> 
       </GlobalState.Provider>

       {/* if we want to access a component outside of a globalcontext it will show undefined so we have to wrap inside the globalcontext.provider */}
    </div>
  )
}

export default ContextAPI
