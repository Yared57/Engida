import { useState ,createContext} from "react"
import Comp2 from "./comp2.jsx"
import Comp4 from "./comp4.jsx"
export const numContext=createContext()
export default function Comp1(){
    const [num,setnum]=useState(1)
    return (
        <div>
            <h1>Compnent {num}</h1>
            <numContext.Provider value={[num,setnum]}>
                  <Comp2 num={num} onclick={setnum}/>

                  <Comp4 num={num} onclick={setnum}/>
            </numContext.Provider>
      
        </div>
        
    )
}