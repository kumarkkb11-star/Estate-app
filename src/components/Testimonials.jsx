import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'framer-motion'


const Testimonials = () => {
  return (
    <motion.div 
      initial={{opacity:0, x:100}}
      transition={{duration:1.5}}
      whileInView={{opacity:1, x:0}}
      viewport={{once:true}}
      className='container mx-auto py-10 lg:px-32 w-full overflow-hidden ' id='Testimonials'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer 
            <span className='underline underline-offset-4 decoration-1 font-light under'>Testimonials</span></h1>
        <p className='text-center text-gray-500  mb-12 max-w-80 mx-auto'>Real Stories from Those who found with us.</p>

      <div className='flex flex-wrap justify-center gap-8  '>

          {testimonialsData.map((testimonial, index)=>(
            <div key={index} className='max-w-85 border border-gray-200 shadow-lg rounded px-8 py-12 text-center '>
              <img className=' w-20 h-20 rounded-full mx-auto mb-4 ' src={testimonial.image} alt={testimonial.alt} />
            
            <h2>{testimonial.name}</h2>
            <p>{testimonial.title}</p>           

            <div className='flex justify-center gap-1 mt-2 mb-4'>
                {Array.from({length:testimonial.rating}).map((_,i)=>(
                    <img key={i} src={assets.star_icon} className='w-4' alt="star" />
                ))}
            </div>
            
            <p className=' text-gray-700 '>
              From the very first meeting, they understood my vision and helped, me finding the perfact property, Their attention to details and commitment to client satisfacton is unmatched.
            </p>


            </div>
          ))}

      </div>


    </motion.div>
  )
}

export default Testimonials