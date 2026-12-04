const FeatureLost = (props) => {
    return(
        <div className="flex flex-col gap-2 border-r border-b border-l border-gray-300 p-5 m-1">
            <p className="text-xl font-bold ">The Lost Item is {props.item} </p>

            <div className="desc">
                <p className="font-semibold">About Product :- {props.desc}</p>
                <p className="font-semibold">Location :- <span className="text-red-500">{props.loc}</span></p>
            </div>

            <p>Time when the item was lost <span className="text-red-500">{props.time}</span></p>
        </div>
    )
}

export default FeatureLost 