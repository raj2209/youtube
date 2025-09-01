import React, { useState, useEffect } from 'react'
import VideoCards from './VideoCards'
import { YOUTUBE_VIDEO_URL } from '../utils/constants'

const VideoContainer = () => {
    const [videos,setVideos]=useState([]);
    const getVideos = async () => {
        const data = await fetch(YOUTUBE_VIDEO_URL);
        const json = await data.json();
        setVideos(json.items)
    }

    useEffect(() => {
        getVideos();
    }, [])


    return (
        <div className='mt-4 flex flex-wrap gap-4'>
            {videos?.map((video) => <VideoCards key={video.id} info={video} />)}
        </div>
    )
}

export default VideoContainer