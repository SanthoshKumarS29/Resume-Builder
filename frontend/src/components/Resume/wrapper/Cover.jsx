import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Form from '../Form'
import ResumeOne from '../designs/ResumeOne'
import ResumeTwo from '../designs/ResumeTwo'
import { useParams } from 'react-router-dom'
import { resetResume, setResumeData } from '../../../stateHanlder/feature/resume/resumeSlice'
import { logout } from '../../../stateHanlder/feature/auth/authSlice'
import axios from 'axios'

const Cover = () => {
  const dispatch = useDispatch();
  const { templateId } = useParams();
  const resumeData = useSelector((state) => state.resume)

  const { isAuthenticated, isCheckingAuth, token } = useSelector((state) => state.auth);
  const { resumeId } = resumeData;

  const [loading, setLoading] = useState(!resumeId);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (isCheckingAuth || !isAuthenticated || !token) {
      return
    }

    if (resumeId) {
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchResumeData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get('http://localhost:1000/api/route/resume/data', {
          headers: {
            Authorization: `Bearer ${token}`
          },
          signal: controller.signal
        });

        if (controller.signal.aborted) return;

        dispatch(setResumeData(response.data))

      } catch (error) {

        if (controller.signal.aborted) return;
        const status = error.response?.status;

        if (status === 401) {
          if (localStorage.getItem("token") !== token) {
            return;
          }

          localStorage.removeItem("token");

          dispatch(logout());
          dispatch(resetResume());

          return;
        }
        // New user without a saved resume
        if (status === 404) {
          return;
        }

        // Network or backend error
        setError("Unable to load your saved resume.")
      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchResumeData();
    return () => controller.abort();
  }, [dispatch, isCheckingAuth, isAuthenticated, token, resumeId, retry])

  if (isCheckingAuth || loading) {
        return (
            <div className="text-center py-10">
                Loading your resume...
            </div>
        );
    }

    // error handling
    if(error){
      return(
        <div className="text-center py-10">
          <p className="text-red-500 mb-4">{error}</p>
          <button onClick={() => setRetry(prev => prev + 1)} className="bg-blue-600 text-white px-5 py-2 rounded-lg">Try Again</button>
        </div>
      )
    }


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
