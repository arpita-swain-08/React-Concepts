import { useRef } from "react"
import "/src/concepts/Hooks/useRefHook/UserefTask1.css"

const UseRefTask1 = ()=>{

    const themeRef = useRef()
    const changeTheme = ()=>{
        themeRef.current.classList.toggle("dark")
        // console.log(themeRef.current.classList.value);
        
    }
    return (
        <div className="homepage demo remo" ref={themeRef}>
            <button onClick={changeTheme}>Theme</button>
             <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maiores libero quidem eligendi voluptas repellendus possimus eveniet nam veritatis voluptate quos voluptates similique, aliquam dicta laudantium recusandae ad perspiciatis aperiam? Distinctio nostrum similique nihil mollitia, quae corrupti deleniti amet commodi consequuntur excepturi harum at reprehenderit, doloribus ut ab labore. Ad velit fuga, corrupti totam reiciendis vitae laudantium! Inventore illo amet magni accusamus incidunt aut, quis hic nulla molestiae omnis soluta voluptates quisquam dolorum similique impedit praesentium perferendis autem et. Dolorum, neque beatae! Fuga magni minima ut vero, voluptate error laborum deleniti!
             </p>
        </div>
    )
}

export default UseRefTask1