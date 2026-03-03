import React from 'react'
import C1 from './C1'

const PropsDrilling = () => {
    const data = {
        username: 'Arpita Swain',
        message: 'Hello, World!'
    }
  return (
    <div>
        Props Drilling
       <C1 data = {data}/>
    </div>
  )
}

export default PropsDrilling
