import { useContext } from "react";
import { numContext } from "./comp1";
export default function Comp4() {
    const [num,setnum]=useContext(numContext)
    return (
        <div>
            <h1>Component {num}</h1>
            {/* Wrap it in an arrow function! */}
            <button onClick={() => setnum(prev => prev + 1)}>
                Click to Increment
            </button>
        </div>
    );
}