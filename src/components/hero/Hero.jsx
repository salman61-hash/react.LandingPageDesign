import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from './../Button/Button';
const Hero = () => {
  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 flex items-center min-h-screen pt-25 '>
            {/* Hero Content */}
            <div className='flex-1'>
                <span className='bg-amber-100 text-orange-500 text-lg px-5 py-2 rounded-full '>Export Best Quality...</span>
                <h1 className='text-7xl font-bold mt-4'>
                    Testy Organic <span className='text-orange-500'>fruits</span> & <span className='text-orange-500'>Veggies</span><br /> in your City.

                </h1>
                <p className='text-zinc-600 text-lg max-w-[530px] my-8'>
                    Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                </p>
                <Button content="Shop Now"/>
            </div>
            {/* Hero Img */}
            <div className='flex-1'>
                <img src={Grocery} alt="" />
            </div>
        </div>
    </section>
  )
}

export default Hero