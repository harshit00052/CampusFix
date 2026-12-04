import { Link } from "react-router-dom"
import Lost_found from "../pages/Lost-Found.jsx"
import Logo from "./logo.jsx"

const navbar = () => {
    return(
        <div className="flex justify-between px-8 py-5 border-y items-center">
            <Logo />
            
            <div className="flex gap-8">
                <Link className="text-stone-500 text-sm cursor-pointer" to='/Lost-Found'>SUBMIT LOST-FOUND </Link>
                <Link className="text-stone-500 text-sm cursor-pointer" to='/Lost-Found'>VIEW ALL POSTS</Link>
            </div>
        </div>
    )
}

export default navbar