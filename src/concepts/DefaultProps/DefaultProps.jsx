import "./Card"
import Card from "./Card"

const DefaultProps = ()=>{
    let data = [
                {
                    username: "Sundari",
                    age : 21
                },
                {
                    age : 21
                },
                {
                    username : "Maala",
                    age : 22
                }

            ]

    return (
        <div>
            {
               data.map((ele)=>(
                   <Card user = {ele}/>
               )) 
            }
        </div>
    )
}

export default DefaultProps