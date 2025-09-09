
import React from 'react'
import Headings from '../Headings/Headings'
import Fruits from '../../assets/fruits-and-veggies.png'
import Dairy from '../../assets/dairy-and-eggs.png'
import SeaFood from '../../assets/meat-and-seafood.png'
import Button from '../Button/Button'

const Category = () => {

    const cardRender = category.map(item => {
        return (
            <div className='flex-1'>
                <div className='w-full min-h-[30vh] relative -mb-10'>
                    <img src={item.image} alt="" className='absolute bottom-0 '/>
                </div>
                <div className='bg-zinc-100 pt-17 p-8 rounded-3xl'>
                    <h3 className='text-zinc-800 font-bold text-3xl'>{item.title}</h3>
                    <p className='text-zinc-600 mt-3 mb-9'>{item.description}</p>
                    <Button content="See all" />
                </div>

            </div>
        )
    })
    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <Headings Highligt="Shop" Heading="by Category" />
                <div className='flex gap-10 mt-15'>
                    {cardRender}
                </div>
            </div>

        </section>
    )
}

export default Category

const category = [
    {
        id: 1,
        title: 'Fruits & Veggies',
        description: 'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
        image: Fruits
    },
    {
        id: 2,
        title: 'Fruits & Veggies',
        description: 'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
        image: Dairy
    },
    {
        id: 3,
        title: 'Meat & SeaFood',
        description: 'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
        image: SeaFood
    },
]