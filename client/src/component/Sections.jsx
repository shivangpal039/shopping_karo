import React from 'react'
import { Sectioncard } from './Sectioncard'
import myimage from '../assets/b48b8d2d823b837294d4ed09fadcd127.webp'


export const Sections = () => {

  const SectionOptions = [
      { title: "fashion", image: myimage },
      { title: "electronics", image: myimage },
      { title: "toys", image: myimage },
      { title: "dairy product", image: myimage }
  ];

  return (
    <div
    className='w-full bg-white h-[480px] flex items-center'
    >
      <div
      className='w-full h-full flex items-center gap-4 pl-4 overflow-x-auto bg-stone-400
      [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]
      '
      >
        {SectionOptions.map((option,index)=>(
          <Sectioncard
          key={index}
          title={option.title}
          image={option.image}
          />
        ))}

      </div>
    </div>
  )
}
