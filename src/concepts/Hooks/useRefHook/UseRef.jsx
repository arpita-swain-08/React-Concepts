import { useRef, useState } from "react"

const UseRef = () => {

    const [text,setText] = useState("Sundari")
    console.log("hii");
    

    const nameRef = useRef()
    console.log(nameRef)

    const UpdateText = () => {
        nameRef.current.innerText = "Leela"
    }
    console.log("hii");



    return (
        <div>
            {
                // <h1>{text}</h1>
                // <button onClick={()=>setText("Leela")}>Update Name</button>
            }


            <h1 ref={nameRef}>Sundari</h1>
            <button onClick={UpdateText}>Update Name</button>

        </div>
    )
}

export default UseRef