import Logo from "./logo.jsx"

const navbar = () => {
    return(
        <div className="flex justify-between px-8 py-5 border-y items-center">
            <Logo />
            
            <div className="flex gap-8">
                <button className="text-stone-500 text-sm cursor-pointer">SUBMIT LOST-FOUND </button>
                <button className="text-stone-500 text-sm cursor-pointer">VIEW ALL POSTS</button>
            </div>
        </div>
    )
}

export default navbar