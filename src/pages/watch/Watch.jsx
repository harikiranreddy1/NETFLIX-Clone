import React from 'react'
import "./watch.scss";
import { ArrowBackOutlined } from '@mui/icons-material';

export default function Watch() {
  return (
    <div className='watch'>
        <div className="back">
            <ArrowBackOutlined/>
            Home 
        </div>
        <iframe
       
      
       src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1"
       title="YouTube video player"
       frameBorder="0"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
       allowFullScreen
     ></iframe>
        
        </div>
  )
}
