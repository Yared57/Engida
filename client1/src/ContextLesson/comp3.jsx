
import Comp4 from "./comp4.jsx"
export default function Comp3({num,onclick}){
    
    return (
        
        <div>
            <h1>Compnent {num}</h1>
        <Comp4 num={num} onclick={onclick}/>
        </div>
        
    )
}