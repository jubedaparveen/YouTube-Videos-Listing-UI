import React from 'react'
import hero from '../assets/hero.png'

const Youtubelink = ({youtubeLink}) => {
     return (
          <div className=''>
               <div 
               // className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-10'
               >
                    <div>
                         <div className=' w-full h-64 mx-auto  rounded-lg overflow-hidden'> 
                         <img src={youtubeLink.items.snippet.thumbnails.default.url} alt="" width="100%" height="100%" /> 
                    </div>
                    <div className='py-3 space-y-1'>
                         <p className=' text-lg  '>{youtubeLink.items.snippet.title}</p>
                         <p className=' text-sm text-gray-500 '> {youtubeLink.items.snippet.channelTitle}</p>
                         <p className=' text-sm text-gray-500'>Views: {youtubeLink.items.statistics.viewCount}</p>
                         <p className=' text-sm text-gray-500'>Upload Date: {youtubeLink.items.snippet.publishedAt}</p>
                    </div>
                    </div>

                    
               </div>
          </div>
     )
}

export default Youtubelink