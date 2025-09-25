import React from 'react';
import "./featured.scss";
import { InfoOutlined, PlayArrow } from '@mui/icons-material';

const Featured = ({type}) => {
  return (
    <div className='featured'>

      {type && (
        <div className='category'>
          <span>{type==='movie' ? 'Movies' : 'Series'} </span>
          <select name="genre" id="genre">

          <option value=""> Genre</option>
          <option value="adventure">Adventure</option>
            <option value="comedy">Comedy</option>
            <option value="crime">Crime</option>
            <option value="fantasy">Fantasy</option>
            <option value="historical">Historical</option>
            <option value="horror">Horror</option>
            <option value="romance">Romance</option>
            <option value="sci-fi">Sci-fi</option>
            <option value="thriller">Thriller</option>
            <option value="western">Western</option>
            <option value="animation">Animation</option>
            <option value="drama">Drama</option>
            <option value="documentary">Documentary</option>
          </select>
        </div>
      )} 
        <img 
        src='https://mir-s3-cdn-cf.behance.net/project_modules/1400/92096c26796257.5635a96030070.jpg'
        alt=''

        />
        <div className='info'>
            <img src='https://bsmedia.business-standard.com/_media/bs/img/article/2015-07/13/full/1436786485-8405.jpg?im=FeatureCrop,size=(826,465)' alt=''/>
            <span className='desc'> 
                Bahubali, ipsum dolor sit amet consectetur adipisicing elit. Quod nesciunt, reiciendis neque quasi tempore quas accusamus numquam vel! Ducimus adipisci exercitationem nobis doloremque saepe. Sunt esse dicta ducimus explicabo quod!
            </span>
            <div className="buttons">
                <button className='play'>
                 <PlayArrow/>
                 <span>Play</span>
                </button>
                <button className='more'>
                  <InfoOutlined/>
                  <span>More Info</span>  
                </button>
            </div>
        
        </div>

    </div>
  )
}

export default Featured