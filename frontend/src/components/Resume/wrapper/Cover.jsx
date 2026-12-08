import React from 'react'
import { useSelector } from 'react-redux'
import Form from '../Form'
import ResumeOne from '../designs/ResumeOne'

const Cover = () => {
  const resumeData = useSelector((state) => state.resume)

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 items-start px-4 py-8'>
      <div className='min-w-0'>
        <Form />
      </div>

      <div className='min-w-0 lg:sticky lg:top-6'>
        <ResumeOne resumeData={resumeData} />
      </div>
    </div>
  )
}

export default Cover
