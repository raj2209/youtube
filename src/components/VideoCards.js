import React from 'react'

const VideoCards = ({info}) => {

  console.log("info ", info)

  const { snippet, statistics } = info || {};
  const { thumbnails, title, channelTitle, publishedAt } = snippet || {};
  const { viewCount } = statistics || {};
  return (
    <div className='w-[360px] rounded-md'>
      <img className='w-[360px] rounded-md' src={thumbnails?.medium?.url} alt="Video Thumbnail" />
      <div>{title}</div>
      <div>{channelTitle}</div>
      <div>{viewCount} views . {new Date(publishedAt).toLocaleDateString()}</div>
    </div>
  )
}

export default VideoCards;  