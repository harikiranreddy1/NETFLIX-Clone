import React, { useEffect, useState } from 'react'
import "./listItem.scss"
import { Add, PlayArrow, ThumbDownOutlined, ThumbUpAltOutlined } from '@mui/icons-material'

export default function  ({index}) {

  const [isHovered, setIsHovered] = useState(false);
  const trailer = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1";

  const handleMoseEnter = (value) => {
    setIsHovered(value)
  }

  useEffect(() => {
    console.log("isHovered....", isHovered)

    return () => {

    }
  }, [isHovered])


  return (
    <div className="listItem"
    style={{left: isHovered && index * 225 - 50 + index * 2.5}}
    onMouseEnter={() => handleMoseEnter(true)}
    onMouseLeave={() => handleMoseEnter(false)}
    
    >
      <img src="https://stat5.bollywoodhungama.in/wp-content/uploads/2021/02/Salaar-4.jpg" alt="" />
      {isHovered && (
     <>
    
       <iframe
       
        width="560"
        height="315"
        src={trailer}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
       <div className="itemInfo">
        <div className="icons">
          <PlayArrow className='icon' /> 
          <Add className='icon'/>
          <ThumbUpAltOutlined className='icon'/>
          <ThumbDownOutlined className='icon'/>
        </div>
        <div className="itemInfoTop">
          <span>1 hour 14 mins</span>
          <span className='limit'>+16</span>
          <span>1999</span>
        </div>
        <div className="desc">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam, 
          totam provident ratione ab voluptas officiis facere nisi rem quo asperiores.
        </div>
        <div className="genre">Action</div>
       </div>
     </>
      )}

      </div>

      
  );
}
