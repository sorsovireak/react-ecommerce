import { useState } from "react"
import { Link } from "react-router-dom"

function Header() {
    const [isActiveNavbar, setIsActiveNavbar] = useState(false)
    return (
        <>
            <header className='bg-white border border-gray-200 flex py-5 justify-between items-center px-8 lg:px-40'>
                <div className=" flex gap-2 mt-2">
                    <button onClick={() => setIsActiveNavbar(true)} className="lg:hidden flex">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                    <h2 className="font-bold">VEV-STORE</h2>
                </div>
                <div className="text-xl text">
                    <ul className="hidden lg:flex items-center gap-5 ">

                        <li className="hover:underline decoration-blue-500 aria-[]:">
                            <Link to="/">Home</Link>
                        </li>
                        <li className="hover:underline decoration-blue-500">
                            <Link to="/products">Products</Link>
                        </li>
                        <li className="hover:underline decoration-blue-500">
                            <Link to="/contact">Contact</Link>
                        </li>
                        <li className="hover:underline decoration-blue-500">
                            <Link to="/about">About</Link>
                        </li>

                    </ul>
                </div>
                <div className="">
                    <button >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 hover:text-yellow-400">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                        </svg>
                    </button>
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 hover:text-yellow-400">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                    </button>
                    <button>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 hover:text-yellow-400">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>

                    </button>
                </div>
            </header>
            <header className={`${isActiveNavbar ? 'left-0' : '-left-full'} transition-all duration-400 text-white z-[999] bg-gray-700 min-h-screen w-[260px] top-0  p-4 absolute rounded-3xl`}>
                <div className="flex justify-end hover:text-gray-400">
                    <button onClick={() => setIsActiveNavbar(false)}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </button>
                </div>
                <div className="flex flex-col gap-4 mt-4">
                    <Link to="/" className="hover:bg-gray-400 p-2 rounded-lg">Home</Link>
                    <Link to="/products" className="hover:bg-gray-400 p-2 rounded-lg">Products</Link>
                    <Link to="/contact" className="hover:bg-gray-400 p-2 rounded-lg">Contact</Link>
                    <Link to="/about" className="hover:bg-gray-400 p-2 rounded-lg">About</Link>
                </div>
            </header>
        </>
    )
}

export default Header