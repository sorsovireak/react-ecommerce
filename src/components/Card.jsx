import { Link } from "react-router-dom"

function Card(props) {
    const { data } = props
    return (
        <Link to={`/products/${data.id}`} className="bg-white rounded-2xl border border-black overflow-hidden group ">
            <figure className="p-2 h-[100px]  lg:h-[260px]">
                <img className="w-full  h-full  group-hover:scale-110 transition-all duration-75 overflow-hidden" src={data.image} alt="" />
            </figure>
            <div className="px-2 py-1">
                <h3 className="">${data.title}</h3>
                <p className="">${data.price}</p>
            </div>
        </Link>
    )
}

export default Card