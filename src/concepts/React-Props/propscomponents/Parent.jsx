import Child from "./Child"

const Parent = () =>{
    return(
        <div id="parent" className="parent">
            <Child name = "Arpita" age = {22} email = "arpita@gmail.com"/>
            <Child name = "Maala" age = {21} email = "maala@gmail.com"/>
            <Child name = "Sheela" age = {25} email = "sheela@gmail.com"/>
        </div>
    )
}

export default Parent