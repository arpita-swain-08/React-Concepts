import React from 'react'
import C2 from './C2'

const C1 = ({data}) => {
    console.log(data)

    const updatedData = {...data, message: 'Hello, world'}
  return (
    <div>
      <C2 data = {updatedData}/>
    </div>
  )
}

export default C1
