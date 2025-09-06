import React from 'react'

const Button = (props) => {
  return (
    <button className='bg-gradient-to-b from-orange-500 to-red-500
     text-white px-6 py-3 rounded-lg hover:scale-105
      hover:from-orange-600 duration-300 transition-all cursor-pointer'>
        {props.content}
    </button>
  )
}

export default Button