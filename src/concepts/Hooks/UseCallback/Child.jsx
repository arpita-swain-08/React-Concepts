import React from 'react'

const Child = ({data}) => {
    console.log("Child")
  return (
    <div>
      <h2>Child</h2>
      <button className="bg-red-500 text-white p-2 rounded cursor-pointer hover:bg-red-600" onClick={data}>Delete User</button>
    </div>
  )
}

export default React.memo(Child)
