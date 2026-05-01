import React from 'react'
import { motion } from 'framer-motion'
// import assets properly
import { assets } from '../assets/assets'
import { aboutInfo } from '../assets/assets'

const About = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        viewport={{ once: true }}
        id='about'
        className='py-20 bg-dark-200'
      >
        <div className='container mx-auto px-6'>

          {/* Heading */}
          <h2 className='text-3xl font-bold text-center mb-4'>
            About <span className='text-purple'>Me</span>
          </h2>

          <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
            Get to know more about my background and passion
          </p>

          {/* image + my journey */}
          <div className='flex flex-col md:flex-row items-center gap-12'>

            {/* image */}
            <div className='md:w-1/2 rounded-2xl overflow-hidden'>
              <motion.img
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                viewport={{ once: false, amount: 0.2 }}
                className='w-full h-full object-cover'
                src={assets.profileImg}
                alt="Profile"
              />
            </div>

            {/* text content */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              viewport={{ once: false, amount: 0.2 }}
              className='md:w-1/2'
            >
              <div className='rounded-2xl p-8'>

                <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>

                <p className='text-gray-300 mb-6'>
                  My journey into web development started with a curiosity to understand how websites work. I began by learning HTML, CSS, and JavaScript, which helped me build a strong foundation in creating simple and responsive web pages.
                </p>

                <p className='text-gray-300 mb-12'>
                  As I continued learning, I explored React to build interactive and dynamic user interfaces. I enjoy creating user-friendly websites and I am continuously improving my skills to grow as a developer and move towards becoming a Full Stack Developer.
                </p>

                {/* cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {
                    aboutInfo.map((data, index) => (
                      <div
                        key={index}
                        className='bg-dark-300 rounded-lg p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'
                      >
                        <div className='text-purple text-4xl mb-4'>
                          <data.icon />
                        </div>
                        <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                        <p className='text-gray-400'>{data.description}</p>
                      </div>
                    ))
                  }
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default About