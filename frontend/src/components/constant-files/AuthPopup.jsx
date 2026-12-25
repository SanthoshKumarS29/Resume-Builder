import React, { useEffect, useRef } from 'react'
import { FiLock, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const AuthPopup = ({ onClose, selectedTemplate }) => {

    const navigate = useNavigate();
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => dialog && dialog.close();
    }, []);

    return (
        <dialog ref={dialogRef} onCancel={onClose} aria-labelledby="auth-popup-title" className="m-auto w-[90%] max-w-md rounded-2xl p-0 shadow-xl backdrop:bg-black/50">
            <div className="relative p-8 text-center">
                <button type="button" onClick={onClose} aria-label="Close popup" className="absolute top-4 right-4 text-gray-500 hover:text-black">
                    <FiX size={22} />
                </button>

                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                    <FiLock size={28} className="text-blue-600" />
                </div>
                <h2 id="auth-popup-title" className="text-2xl font-bold text-gray-900">Let's Build Your Resume</h2>
                <p className="mt-3 text-sm text-gray-500">Log in or create a free account to customize,save and download your resume.</p>
                <div className="mt-6 space-y-3">
                    <button type="button" onClick={() => navigate('/login', { state: { selectedTemplate } })} className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700">Login</button>
                    <button type="button" onClick={() => navigate('/register', { state: { selectedTemplate } })} className="w-full rounded-lg border  border-gray-300 py-3  font-medium hover:bg-gray-50" > Create Account</button>
                </div>
                <button type="button" onClick={onClose} className="mt-5 text-sm text-gray-500 hover:text-black">Continue Browsing
                </button>
            </div>
        </dialog>

    )
}

export default AuthPopup
