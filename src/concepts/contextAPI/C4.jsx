import React, { useContext } from 'react'
import { GlobalState } from './ContextAPI'

const C4 = () => {

    const res = useContext(GlobalState)
    console.log(res)
    
    return (
        <div>
            C4
        </div>
    )
}

export default C4
