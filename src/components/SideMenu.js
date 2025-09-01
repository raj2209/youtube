import React from 'react'
import { useSelector } from 'react-redux'

const SideMenu = () => {


    const showMenu=useSelector((state)=>state.config.showMenu);
    if(!showMenu) return null;
    return (
        <div className='p-3 bg shadow-md flex flex-col gap-4'>
            <div>
                <ul className='flex flex-col gap-2 font-bold'>
                    <li>Home</li>
                    <li>Shorts</li>
                    <li>Subscriptions</li>

                </ul>
            </div>
            <hr></hr>
            <div>
                <h1 className='font-bold mb-2'>You</h1>
                 <ul className='flex flex-col gap-2'>
                    <li>History</li>
                    <li>Playlists</li>
                    <li>Your videos</li>

                </ul>
            </div>
            <hr></hr>
            <div>
                <h1 className='font-bold mb-2'>Explore</h1>
                <ul className='flex flex-col gap-2'>
                    <li>Shopping</li>
                    <li>Music</li>
                    <li>Movies</li>

                </ul>
            </div>
            <hr></hr>
            <div>
                <h1 className='font-bold mb-2'>Explore</h1>
                <ul className='flex flex-col gap-2'>
                    <li>Shopping</li>
                    <li>Music</li>
                    <li>Movies</li>

                </ul>
            </div>
            <hr></hr>
            <div>
                <h1 className='font-bold mb-2'>Explore</h1>
                <ul className='flex flex-col gap-2'>
                    <li>Shopping</li>
                    <li>Music</li>
                    <li>Movies</li>

                </ul>
            </div>
        </div>
    )
}

export default SideMenu