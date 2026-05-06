import { useEffect, useState } from 'react'
import Youtubelink from './component/youtubelink'

function App() {
  const [youtubeLink, setYoutubeLink] = useState([])

    useEffect(() => {
      const controller = new AbortController()

      const fetchYoutubeLink = async () => {
        try {
          const response = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos', { signal: controller.signal })
          const data = await response.json()
          setYoutubeLink(data.data.data)  
        } catch (error) {
          if (error.name === 'AbortError') {
            console.log('Fetch aborted')
          } else {
            console.error('Error fetching YouTube links:', error)
          }
        }
        // console.log(setYoutubeLink(data.items) )
      }
      
      fetchYoutubeLink()

      return () => {
        controller.abort()
      }
    }, [])


  return (
    <>
      <div className=" min-h-screen bg-[#0F0F0F] text-white">
        <div className="text-center py-10 text-2xl font-bold border-b-2 border-gray-300/20">
          <h1>YouTube Videos Listing UI</h1>
        </div>
        <div className=" py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {
            youtubeLink.map((link) => (
              <Youtubelink key={link.items.id} youtubeLink={link} />
            ))
          }
        </div>
      </div>
    </>
  )
}

export default App
