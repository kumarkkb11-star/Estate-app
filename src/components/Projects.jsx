import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import { motion } from 'framer-motion'


const Projects = () => {

  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardToShow, setCardToShow] = useState(1)

  //
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [currentTranslate, setcurrentTranslate] = useState(0)

  const handleMouseDown= (e) => {
    setIsDragging(true)
    setStartX(e.clientX)
  }

  const handleMouseMove =(e) => {
    if (!isDragging) return 
    const diff= e.clientX - startX
    setcurrentTranslate(diff)

  }

  const handleMouseUp =() => {
    setIsDragging(false)
    
    if(currentTranslate > 100 ){
      prevProject()
    }
    else if( currentTranslate < -100){
      nextProject()
    }
    setcurrentTranslate(0)
  }

  const handleMouseLeave =() => {
    setIsDragging(false)
    setcurrentTranslate(0)
  }
  




  const nextProject= () => {
    setCurrentIndex((prevIndex)=> (prevIndex + 1) % projectsData.length )
  }
  const prevProject= () => {
    setCurrentIndex ((prevIndex)=> prevIndex === 0 ? projectsData.length-1 : prevIndex-1 )
  }

  useEffect(() => {
    const updateCardToShow = () => {
     if(window.innerWidth >= 1024){
        setCardToShow(projectsData.length)
     }
     else{
      setCardToShow(1)
     };
    }
    
    updateCardToShow();

    window.addEventListener('resize', updateCardToShow);
    return ()=>  window.removeEventListener('resize', updateCardToShow);
    
    
  }, [])
  
  

  return (
    <motion.div 
      initial={{opacity:0, x:-100}}
      transition={{duration: 1.5}}
      whileInView={{opacity:1, x:0}}
      viewport={{once:true}}

      className='container mx-auto py-4 pt-14 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects 
            <span className='underline underline-offset-4  decoration-1 font-light'>Completed</span></h1>

        <p className='text-center text-gray-500 mb-8 m-auto max-w-80'> Crafting Spaces, Building Legacies- Explore Our Portfolio</p>
        
        {/* slider btn */}

        <div className='flex justify-end mb-8'>
          <button 
            onClick={prevProject}
            className='p-3 bg-gray-200 rounded mr-2' aria-label='Previous Project'>
            <img src={assets.left_arrow} alt="Previous" />
          </button>

          <button 
            onClick={nextProject} 
            className='p-3 bg-gray-200 rounded mr-2' aria-label='Next Project'>
            <img src={assets.right_arrow} alt="Nest" />
          </button>
        </div>

        {/* project slider container */}
      
        <div className='overflow-hidden'>
          <div className='flex gap-8 transition-transform ease-in-out duration-500 '
             style={{
             transform: `translateX(calc(-${(currentIndex * 100) / cardToShow}% + ${currentTranslate}px))`
            }}            
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            >

            {projectsData.map((project, index)=>(
              <div className=' relative flex shrink-0 w-full sm:w-1/4 ' key={index}>
                <img src={project.image} alt={project.title} className='w-full h-auto mb-14'/>
                <div className='absolute  left-0 right-0 bottom-5 flex justify-center '>
                    <div className=' inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                      <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>

                      <p className='text-gray-500  text-sm'>
                        {project.price} <span className='px-1'></span> {project.location}
                      </p>

                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    
    </motion.div>
  )
}

export default Projects