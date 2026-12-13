import React from 'react'

function PageHeader({title,description,action}) {
  return (
    <div className='mb-6 flex flex-wrap items-start justify-between gap-3'>
      <div>
        <h1 className='text-2xl font-bold text-base-content/50'>{title}</h1>
        {
            description?(
                <p className='mt-1 text-sm text-base-content/60'>{description}</p>
            ):null
        }
      </div>
    </div>
  )
}

export default PageHeader
