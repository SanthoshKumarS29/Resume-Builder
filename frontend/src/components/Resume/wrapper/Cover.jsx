import React from 'react'
import { useSelector } from 'react-redux'
import Form from '../Form'
import ResumeOne from '../designs/ResumeOne'
import ResumeTwo from '../designs/ResumeTwo'
import { useParams } from 'react-router-dom'

const Cover = () => {
  const resumeData = useSelector((state) => state.resume)
  const { templateId } = useParams();

  console.log('resumedata in form edit page', resumeData)

  const renderTemplate = () => {
    switch (templateId) {
      case 'one':
        return <ResumeOne
          resumeData={resumeData}
          showSampleFallback={true}
        />;
      case 'two':
        return <ResumeTwo 
          resumeData={resumeData}
          showSampleFallback={true}
        />;
      default:
        return <p>Selected resume template not found.</p>;;
    }
  }

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 items-start px-4 py-8'>
      <div className='min-w-0'>
        <Form />
      </div>

      <div className='min-w-0 lg:sticky lg:top-6'>
        {renderTemplate()}
      </div>
    </div>
  )
}

export default Cover
