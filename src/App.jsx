import { ToastContainer } from "react-toastify"
import ConditionalRendering from "./concepts/ConditionalRendering/ConditionalRendering"
import TernaryRender from "./concepts/ConditionalRendering/TernaryRender"
import CreateComponent from "./concepts/createComponent/createComponent"
import DefaultProps from "./concepts/DefaultProps/DefaultProps"
import FormHandling from "./concepts/form handling/FormHandling"
import Fragments from "./concepts/Fragments/Fragments"
import HooksHome from "./concepts/Hooks/HooksHome"
import JsxExpression from "./concepts/jsxExpression/jsxExpression"
import Listandkeys from "./concepts/Listandkeys/Listandkeys"
import ReactIcons from "./concepts/react-icons/React_icons"
import PropsHome from "./concepts/React-Props/PropsHome"
import RouterLayout from "./concepts/ReactRouter/RouterLayout"
import PropsDrilling from "./concepts/PropsDrilling/PropsDrilling"
import ContextAPI from "./concepts/contextAPI/ContextAPI"
import HOC from "./concepts/HOC/HOC"
import ReactOptimization from "./concepts/Optimization/ReactOptimization"
 

 

const App =()=>{
    return (
        <div id="app">
            {/* <CreateComponent/>
            <JsxExpression/> */}
            {/* <ConditionalRendering/> */}
            {/* <TernaryRender/> */}
            {/* <PropsHome/> */}
            {/* <ReactIcons/> */}
            <HooksHome/>
            {/* <DefaultProps/> */}
            {/* <Fragments/> */}
            {/* <Listandkeys/> */}
            {/* <FormHandling/> */}
            {/* <RouterLayout/> */}
             {/* <PropsDrilling/> */}
             {/* <ContextAPI/> */}
             {/* <HOC/> */}
             {/* <ReactOptimization/> */}







            <ToastContainer/>
        </div>
    )
}

export default App