
import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
function ProductsDetail() {
   const [isLoading, setIsloading] = useState(true)
  const [data, setData] = useState([]);
  const route = useParams()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${route.id}`)
        setData(res.data)
      } catch (error) {
        console.log('Error: ', error);
      }finally{
        setIsloading(false)
      }
    }
    fetchData()
  }, [route])
  return (
    <>
    {
        isLoading == true &&
        <div className="text-4xl items-center justify-center my-10">
          <div className="flex items-center justify-center gap-1">
            <div className="border-gray-300 h-8 w-8 animate-spin rounded-full border-2 border-t-gray-600 ">

            </div>
          </div>
        </div>
      }
     {
      isLoading == false && (
        <div>
    <div className="bg-gray-100 w-full py-2 gap-1">
      <div className="max-w-[90%] lg:max-w-5xl mx-auto flex">
        <Link to="/products">Home</Link>
        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
        </span>
        <Link to="/products">Products</Link>
        <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
        </span>
        <span className="font-bold ">{data.title}</span>

      </div>
      <div className="my-10 max-w-[90%] lg:max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-4 ">
          <div className=" border border-gray-300 ">
            <img className="w-full h-full  " src={data.image} alt="" />
          </div>
          <div className="">
            <h2 className="text-lg">{data.category}</h2>
            <h1 className="text-3xl">${data.title}</h1>
            <h1 className="text-3xl">${data.price}</h1>
            <div className=" flex items-center gap-4 my-8 ">
              <div className=" border border-gray-500 w-32 py-2 flex items-center justify-evenly text-md ">
                <button>-</button>
                <button>1</button>
                <button>+</button>
              </div>
              <button className="bg-black rounded-2xl text-white px-8 py-2">Add to cart</button>
              <button className="bg-yellow-400 rounded-2xl hover:bg-yellow-200 text-white px-8 py-2">Pay now</button>
            </div>
            <hr />
            <p className="mt-4 text-gray-500">${data.description}</p>
          </div>

        </div>

      </div>
    </div>
    </div>
      )
} 
    </>
  )
}

export default ProductsDetail