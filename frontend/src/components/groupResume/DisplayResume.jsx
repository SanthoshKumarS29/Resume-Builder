import React, { useEffect, useState } from 'react'
import axios from 'axios';
import ResumeOne from '../Resume/designs/ResumeOne'
import ResumeTwo from '../Resume/designs/ResumeTwo'
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import { setResumeData, resetResume } from '../../stateHanlder/feature/resume/resumeSlice';
import { hasResumeContent } from '../../uitls/resumeHelper';
import { sampleData } from '../../uitls/sampleData';
import { logout } from '../../stateHanlder/feature/auth/authSlice';
import AuthPopup from '../constant-files/AuthPopup';

const DisplayResume = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const resumeData = useSelector((state) => state.resume);
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const pendingTemplate = location.state?.selectedTemplate;

  const { isAuthenticated, isCheckingAuth, token } =
    useSelector((state) => state.auth);

  const [result, setResult] = useState(null);

  useEffect(() => {
    if (isCheckingAuth || !isAuthenticated || !token) {
      return;
    }
    if (!pendingTemplate) {
      return;
    }
    if (!['one', 'two'].includes(pendingTemplate)) {
      return;
    }
    if (result?.token !== token) {
      return;
    }
    if (result?.error) {
      return;
    }
    navigate(`/resumebuilder/${pendingTemplate}`, {
      replace: true
    });

  }, [isCheckingAuth, isAuthenticated, token, pendingTemplate, result, navigate]);

  useEffect(() => {
    if (isCheckingAuth) return;

    dispatch(resetResume());
    setResult(null);

    if (!isAuthenticated || !token) return;

    const controller = new AbortController();

    const fetchResumeData = async () => {
      try {
        const response = await axios.get('http://localhost:1000/api/route/resume/data', {
          headers: {
            Authorization: `Bearer ${token}`
          },
          signal: controller.signal
        });
        if (controller.signal.aborted) return;
        dispatch(setResumeData(response.data));
        setResult({
          token,
          hasSavedResume: true
        });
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

        setResult({
          token,
          hasSavedResume: false,
          error: status === 404
            ? null
            : "Unable to load your saved resume"
        });
      }
    };

    fetchResumeData();
    return () => controller.abort();
  }, [dispatch, isCheckingAuth, isAuthenticated, token]);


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

  if (
    isCheckingAuth ||
    (isAuthenticated && result?.token !== token)
  ) {
    return (
      <div className="text-center py-10">
        Loading templates...
      </div>
    );
  }

  const handleTemplateSelect = (templateId) => {

    if (isCheckingAuth) return;

    if (!isAuthenticated || !token) {
      setSelectedTemplate(templateId);
      setShowAuthPopup(true);

      return
    }

    navigate(`/resumebuilder/${templateId}`);
  };

  const displayData =
    isAuthenticated &&
      result?.token === token &&
      result?.hasSavedResume
      ? resumeData
      : sampleData;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Resume Designs</h1>
      {isAuthenticated && result?.error && (
        <p className="text-red-600 text-center mb-4">
          {result.error}
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {templates.map((template) => {
          const TemplateComponent = template.component;

          return (
            <div className="bg-white rounded-lg shadow-md overflow-hidden" key={template.id}>
              <div className="bg-gray-100 px-4 py-2">
                <h2 className="text-xl font-semibold text-gray-800">{template.name}</h2>
              </div>
              <div className="p-4">
                <div className="aspect-auto overflow-hidden bg-white border border-gray-200">
                  <TemplateComponent
                    resumeData={displayData}
                    showSampleFallback={false}
                  />
                </div>
              </div>
              <button onClick={() => handleTemplateSelect(template.id)} className="w-full">
                <div className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
                  Use this Template
                </div>
              </button>
            </div>
          )


        })}
      </div>
      {showAuthPopup && (
        <AuthPopup
          selectedTemplate={selectedTemplate}
          onClose={() => {
            setShowAuthPopup(false)
            setSelectedTemplate(null)
          }}
        />
      )}
    </div>
  )
}

export default DisplayResume