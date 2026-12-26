import { useState } from "react";

function Todoform({addTodo}){
    const [text,setText]= useState("");
    const handlesubmit =()=>{

        if(text.trim()==="") return;
        addTodo(text);
        setText("");
    }

    return(
        <div className="inputbox">

            <input 
            type="text" 
            placeholder="Enter your task"
            value={text}
            onChange={(e)=>setText(e.target.value)}
            onKeyDown={(e)=>{if(e.key==="Enter")handlesubmit()}}
            />

            <button onClick={handlesubmit}>Add</button>
        </div>
    )
}

export default Todoform;
