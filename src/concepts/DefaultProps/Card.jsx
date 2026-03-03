const Card = ({user : {username = "user",age = 18}}) =>{
    console.log(username);
    
    return (
        <div>
            <h1>{username}</h1>
            <h3>{age}</h3>
            <hr />
        </div>
    )
} 


export default Card