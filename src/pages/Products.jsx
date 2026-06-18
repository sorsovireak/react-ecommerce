import Card from "../components/Card"
import { useEffect, useState } from "react"
import axios from "axios"
function Products() {
  const [isLoading, setIsloading] = useState(true)
  const [data, setData] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/products')
        setData(res.data)
      } catch (error) {
        console.log('Error: ', error)
      } finally {
        setIsloading(false)
      }
    }
    fetchData()
  }, [])
  return (
    <div className="my-10 max-w-[90%] lg:max-w-5xl mx-auto">
      <h1 className="text-center text-2xl uppercase">All Products</h1>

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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
            {
              data?.map(item => (
                <Card key={item.id} data={item} />
              ))}
          </div>
        )
      }



    </div>
  )
}

export default Products