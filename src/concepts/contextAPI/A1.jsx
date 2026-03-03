import React, { useContext } from 'react'
import { GlobalState } from './ContextAPI'

const A1 = () => {

    const res = useContext(GlobalState)
    console.log(res)

  return (
    <div>
      A1
    </div>
  )
}

export default A1
