// jsx expression is used to access   the js variables or functions inside the jsx
// syntax - {}
//! Note- inside the jsx expression initialization is not possible to declare a variable but initialization is possible
// any arrow function returning an element then called jsx component
// if not returning any element then it is called javascript function






 

const JsxExpression = () => {
    let username = 'JsxExpression'
    let arr = ['seela','b','c']

    let demo = () => {
    console.log("welcome to React")
    }
    return (

        <div>
            <h1>{username}</h1>
            {username = 'leela'}
            <br /><br />
            {username}
            <br /> <br />
            <button onClick={demo}>Click</button>

        {
            arr.map((ele)=>{
                return <h1>{ele}</h1>
            })
        }
        </div>

    )
}



export default JsxExpression