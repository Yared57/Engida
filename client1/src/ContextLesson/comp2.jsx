import { numContext } from "./comp1.jsx"

import { useContext } from "react"
export default function Comp2(){

    const [num,setnum]=useContext(numContext)
    return (
        
        <div>
            <h1>Compnent {num}</h1>
        
        </div>
        
    )
}