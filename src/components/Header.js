import React from 'react';
import MENU_ICON from '../assets/hamburger-menu-4.svg';
import LOGO from '../assets/YouTube-Logo.png';
import USER_ICON from '../assets/user.jpg';
import { useDispatch } from 'react-redux';
import { toggleMenu } from '../utils/configSlice';

const Header = () => {
    const dispatch=useDispatch();
    const handleMenuToggle=(e)=>{
        e.preventDefault();
        dispatch(toggleMenu());
    }
    return (
        <div className='flex items-center bg shadow-md grid grid-cols-12 p-2'>
            <div  className=' flex grid-cols-1 gap-2'>
           <img className='w-8'  src={MENU_ICON} alt='Menu Icon' onClick={handleMenuToggle} />
                <img className='w-20' src={LOGO} alt='YouTube Logo' />

            </div>
            <div className='col-span-1'>
            </div>
            <div className='col-span-6 text-center'>
                <input className='w-[80%] px-2 py-1 border rounded-l-xl' type='text' placeholder='Search' />
                <button className='w-[10%] px-2 py-1 border-l-0 border rounded-r-xl '>🔍</button>
            </div>
            <div className='col-span-1'>
                <img className='w-8' src={USER_ICON} alt='user icon ' />
            </div>
        </div>
    )
}

export default Header;  