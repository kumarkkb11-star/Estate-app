import React from 'react'
import { useState } from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Contact = () => {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...")
    const formData = new FormData(event.target);
    formData.append("access_key", "bd6fd5f5-77c4-4de0-9667-93a9e2af360f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
  
    const data = await response.json();
    
    if(data.success){
      toast.success("Your from is submitted sucessfully😁");
      setResult("Send Message");
      event.target.reset();

    }
    else{
      toast.error(data.message)
      setResult("Send Message")
    }
  };


  return (
    <motion.div 
      initial={{opacity:0, y:85}}
      transition={{duration:1.5}}
      whileInView={{opacity:1, y:0}}
      viewport={{once:true}}
      className=' text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
        <h2 className='text-2xl sm:text-4xl font-bold text-center'>Contact
            <span className='underline underline-offset-4 decoration-1 font-light'> With Us</span></h2>
        
        <p className='text-gray-600 text-center max-w-80 m-auto mt-2'>Ready to make a Move? Let's Build Your Future together</p>


        <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>

            <div className='flex flex-wrap '>

              <div className='w-full md:w-1/2 text-left'>Your Name
                <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' name='name' type="text" placeholder='Your Name' required id="" />
              </div>

              <div className='w-full md:w-1/2 text-left md:pl-4'>Your Email
                <input type="email" className='w-full border border-gray-300 rounded py-3 px-4 mt-2'  placeholder='youremail@gmail.com' required  name="email" id="" />
              </div>

            </div>

            <div className='my-6 text-left'>Message 
                <textarea name="message" className='w-full border border-gray-300 rounded py-5 px-4 mt-2 h-48 'placeholder='message' required id=""></textarea>
            </div>

            <button className='bg-blue-600 py-1 px-8 rounded text-white'>{result ? result : "Send Message"}</button>

        </form>
    </motion.div>
  )
}

export default Contact