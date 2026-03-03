import { IoHomeOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import DOGY  from "../../assets/Dogy.jpg"

const Reacticons = () =>{
    return(
        <div>
            React-Icons Implementation
            <h1><IoHomeOutline size={200} color="brown"/></h1>
            <h1><RxHamburgerMenu size={200}/></h1>
            <img src={DOGY} alt="" width={800} height={500}/>
        </div>
    )
}

export default Reacticons