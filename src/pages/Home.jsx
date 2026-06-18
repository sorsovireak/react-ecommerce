import axios from "axios"
import Card from "../components/Card"
import { useEffect, useState } from "react"
function Home() {
  
  const [data, setData] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/products?limit=8')
        setData(res.data)
      } catch (error) {
        console.log('Error: ', error)
      }
    }
    fetchData()
  }, [])
  return (
    <div>
      <div className="bg-[url('https://static.vecteezy.com/system/resources/thumbnails/037/236/239/small_2x/ai-generated-fashion-store-advertisment-background-with-copy-space-free-photo.jpg')] bg-center  bg-contain flex items-center h-screen px-4 lg:px-40">
        <div className="text-white ">
          <h2 className="text-4xl font-bold">New Collection</h2>
          <h1 className="text-6xl font-bold">LUXERY <br /> BRAND</h1>
          <p className="text-3xl">Explor new-in product and best seller</p>
          <button className="hover:bg-amber-100 bg-white w-50 h-10 rounded-2xl text-black mx-2 my-6  ">View Details</button>
        </div>
      </div>
      <div className="my-20 max-w-[90%] lg:max-w-5xl mx-auto">
        <h1 className="text-center text-3xl font-bold">Best seller</h1>
        <p className="text-center">Explore oue best seller Products</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">


          {
            data?.map(item => (
              <Card key={item.id} data={item} />
            ))
          }




        </div>
        <div className=" mt-5 justify-center flex items-center">
          <button className="bg-transparent px-8 py-2 border rounded-2xl border-black">Explore More</button>
        </div>
      </div>


    </div>
  )
}

export default Home