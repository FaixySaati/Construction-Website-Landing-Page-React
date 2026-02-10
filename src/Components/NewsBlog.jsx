import React from 'react'
import FourRows from './FourR'


const NewsBlog = () => {
  return (
      <section className=''>
      <div className='flex max-w-[1200px] '>
      <FourRows
      BadgeText="News & Blog"
      Title="Read Our Insights"
      Text="Architects and engineers collaborate to create detailed design plans that translate concepts
                            into feasible structures."
      ButtonText="Browse All Blog"
      ShowBlogCard={true}
      variant="secondary"
       />
      
       <div>
       
       </div>
        </div>
    </section>
  )
}

export default NewsBlog
