import React, { useRef } from 'react'
import { toast } from 'react-toastify'

const Uncontolled = () => {
    const usernameRef = useRef(null)
    const handleForm = (e) => {
        e.preventDefault()
        const username = usernameRef.current.value
        if (!username) {
            toast.error("All fields are required",{position:'top-center'})
            return
        }
        console.log("hello");
    }
    return (
        <>
            <h1>Uncontrolled</h1>

            <form onSubmit={handleForm}>
                <input type="text" placeholder='enter your name' ref={usernameRef} />
                <br />
                <button>Submit</button>
            </form>
        </>

    )
}

export default Uncontolled
