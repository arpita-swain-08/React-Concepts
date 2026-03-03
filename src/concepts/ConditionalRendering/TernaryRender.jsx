
import "/src/index.css"

const TernaryRender = ()=>{
    let value = false 
    let per = 81
    let theme = "dark"
    return(
        <div>
            {value?<h1>Hello</h1>:<h1>Bye</h1>}
            {(per>70)?<p>Grade - A</p>:(per>50 && per < 70)?<p>Grade - B</p>:<p>Fail</p>}
            <h1 style={theme==="Dark"?{backgroundColor:"teal"}:{backgroundColor:"red"}}>Theme</h1>
            <div className={`box ${theme==="dark"?"dark" : "light"}`}></div>
        </div>
    )
}

//

export default TernaryRender