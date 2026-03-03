import "/src/index.css"
import { FiEdit } from "react-icons/fi";

const UseStateHookTask = () => {
    const [userData, setUserData] = useState({
        username: "Sundari",
        age: 21,
        email: "sundari@gmail.com",
        phn: 1234,
        loc: bbsr,
        gender: "female",
        b_grp: "B+"
    })

    const { username, age, email, phn, loc, gender, b_grp } = userData

    const updateName = () => {
        const newValue = prompt("Enter your name : ")
        setUserData({ ...userData, username: newValue })
    }

    return (

        <div className='task2'>
            <div className='card'>
                <div className="img">L</div>
                <div className="text">
                    <h2>
                        {username}<FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={updateName} />
                    </h2>
                    {/* <p>
                        {age}<FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={} />
                    </p>
                    <p>
                        {email}<FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={} />
                    </p>
                    <p>
                        {phn}<FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={} />
                    </p>
                    <p>
                        {loc} <FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={} />
                    </p>
                    <p>
                        {gender} <FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={} />
                    </p>
                    <p>
                        {b_grp} <FiEdit style={{ cursor: "pointer", marginLeft: "8px" }} onClick={} />
                    </p> */}
                </div>
            </div>
        </div>
    )

    
}

export default UseStateHookTask