import React from 'react'

const Headings = (props) => {
    return (
        <div className='w-fit m-auto'>
            <h2 className='md:text-5xl text-2xl font-bold text-[2.5rem]'>
                <span className='text-orange-500'>{props.Highligt}</span> {props.Heading}
            </h2>
            <div className='w-34 h-1 bg-orange-300 ml-auto mt-3'>

            </div>
        </div>
    )
}

export default Headings