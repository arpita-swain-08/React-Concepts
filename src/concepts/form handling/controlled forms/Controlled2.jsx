import React, { useState } from 'react'

const Controlled2 = () => {
    const [formData, setformData] = useState({
        username : "",
        email : "",
        password : "",
        course : ""
    })

    const {username,email,password,course}=formData

    const handleInput = (e) => {
        const { name, value } = e.target
        console.log(name,value)
        setformData({ ...formData, [name]: value })
    }

    const handleform=(e)=>{
            e.preventDefault()
    }
    return (
        <div>
            <form  onSubmit={handleform}>
                <div><input type="text" placeholder='Enter your name' name='username' value={username} onChange={handleInput}/></div>
                <div><input type="email" placeholder='email' name='email' value={email} onChange={handleInput}/></div>
                <div><input type="password" placeholder='password' name='password' value={password} onChange={handleInput}/></div>
                <div>
                    <label htmlFor="">Course : </label>
                    <select name="">
                        <option name = "course" value={course}></option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="MCA">MCA</option>
                        <option value="B.Sc">B.Sc</option>
                        <option value="MBA">MBA</option>
                    </select>
                </div>
                <div>
                    <button>Submit</button>
                </div>
            </form>
        </div>
    )
}

export default Controlled2
