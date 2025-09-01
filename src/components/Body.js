import React from 'react'
import SideMenu from './SideMenu';
import ButtonList from './ButtonList';
import VideoContainer from './VideoContainer';

const Body = () => {


    return (
        <div className=' grid grid-cols-12'>
            <div className='col-span-2'>
                <SideMenu />
            </div>
            <div className='p-4 col-span-10 flex flex-col gap-4'>
                <ButtonList />
                <VideoContainer />
            </div>

        </div>

    )
}

export default Body;