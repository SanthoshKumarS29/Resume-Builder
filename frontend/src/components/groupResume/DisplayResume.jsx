import React, { useEffect } from 'react'
import axios from 'axios';
import ResumeOne from '../Resume/designs/ResumeOne'
import ResumeTwo from '../Resume/designs/ResumeTwo'
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import { setResumeData } from '../../stateHanlder/feature/resume/resumeSlice';
import { hasResumeContent } from '../../uitls/resumeHelper';

const DisplayResume = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const resumeData = useSelector((state) => state.resume);

  useEffect(() => {
    const fetchResumeData = async () => {
      try{
        const response = await axios.get('http://localhost:1000/api/route/resume/data');
        dispatch(setResumeData(response.data));
      } catch (error) {
        console.error('Error fetching resume data:', error);
      }
    };
    fetchResumeData();
  }, [dispatch]);

  const templates = [
    {
      id: 'one',
      name: 'Resume Design 1',
      component: ResumeOne
    },
    {
      id: 'two',
      name: 'Resume Design 2',
      component: ResumeTwo
    }
  ]

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Resume Designs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {templates.map((template) => {
          const TemplateComponent = template.component;
          const showSampleFallback = !hasResumeContent(resumeData);
          
          return(
            <div className="bg-white rounded-lg shadow-md overflow-hidden" key={template.id}>
              <div className="bg-gray-100 px-4 py-2">
                <h2 className="text-xl font-semibold text-gray-800">{template.name}</h2>
              </div>
              <div className="p-4">
                <div className="aspect-auto overflow-hidden bg-white border border-gray-200">
                  <TemplateComponent 
                    resumeData={resumeData} 
                    showSampleFallback={showSampleFallback}
                  />
                </div>
              </div>
              <button onClick={() => navigate(`/resumebuilder/${template.id}`)} className="w-full">
                <div className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
                  Use this Template
                </div>
              </button>
            </div>
          )


        })}
      </div>
    </div>
  )
}

export default DisplayResume