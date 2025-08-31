import React from 'react'

const Nav = () => {
    return (
        <div >
            <div className='flex justify-between px-7 py-4 items-center border-b border-green-400 '>
                <div>
                    <h1 className='text-3xl font-serif font-bold text-green-700'>Medical</h1>
                </div>

                <div className='flex gap-32 font-sans text-lg text-green-800'>
                    <a href="./home.jsx">Home</a>
                    <a href="./about.jsx">About us</a>
                    <a href="./services.jsx">Services</a>

                </div>

                <div><a className='bg-green-600 text-white text-lg hover:bg-green-700 py-2 px-3 rounded-xl shadow-sm shadow-black' href="./contact.jsx">Contact Us</a></div>
            </div>
        </div>
    )
}

export default Nav