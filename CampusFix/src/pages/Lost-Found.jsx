import { useState } from "react"
import Found_item_Form from "../components/found_item_form"
import Lost_item_Form from "../components/lost_item_form"


const Lost_found = () =>{
    const[R_Lost, setR_Lost] = useState(true)
    const[R_Found, setR_Found] = useState(false)

    const RL = () => {
        setR_Lost(true);
        setR_Found(false);
    }

    const RF = () => {
        setR_Lost(false);
        setR_Found(true);
    }


    return(
        <div className="grid grid-rows-[9vh_67vh] px-10 py-10 border-l ">
            <div className="flex items-center px-4 button border-b border-x border-gray-500">
                <button className=" cursor-pointer px-4 py-2 rounded h-full" onClick={RL} >Report Lost</button>
                <button className=" px-4 py-2 rounded cursor-pointer h-full" onClick={RF}>Report Found</button>
            </div>
            <div className="form border-x border-b border-gray-500 overflow-y-auto px-10 py-10">
                {R_Lost ? <Lost_item_Form /> : <Found_item_Form />}
            </div>
        </div>
        
    )
}

export default Lost_found