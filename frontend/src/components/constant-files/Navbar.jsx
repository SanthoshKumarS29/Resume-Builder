import React, { useState } from 'react'
import { VscNotebook } from "react-icons/vsc";
import { Link } from 'react-router-dom';
import { IoIosContact } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {logout} from '../../stateHanlder/feature/auth/authSlice'
import { resetResume } from '../../stateHanlder/feature/resume/resumeSlice';

const Navbar = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showDropdown, setShowDropdown] = useState(false);
    const { user, isAuthenticated, isCheckingAuth } = useSelector((state) => state.auth);

    const handleLogout = () => {

        // remove authentication token from local storage
        localStorage.removeItem('token');
        localStorage.removeItem('activationToken');

        // clear authentication state
        dispatch(logout());

        // clear resume state
        dispatch(resetResume());

        // close profile dropdown
        setShowDropdown(false);

        // navigate to login page
        navigate('/', { replace: true });
    }

  return (
    <div>
        <div className='flex justify-between p-4'>
            <Link to='/' className='flex items-center gap-2'>
                <b className='text-blue-400'><VscNotebook size={34}/></b>
                <b className='text-base md:text-2xl lg:text-3xl'>Resume Builder</b>
            </Link>
            <div className='flex items-center gap-1 md:gap-4'>
                {isCheckingAuth ? (
                    <div className="h-9 w-24 rounded-md bg-gray-200 animate-pulse">
                    </div>

                ) : isAuthenticated ? (

                    <div className="relative">

                        {/* Profile Button */}

                        <button type="button" aria-expanded={showDropdown} onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-2" >

                            <div className="w-9 h-9 rounded-full  bg-blue-600 text-white flex items-center justify-center font-semibold">
                                {user?.username?.charAt(0).toUpperCase() || "U"}

                            </div>
                            <span className="font-medium">{user?.username}</span>
                            <span className="text-xs">▼</span>

                        </button>

                        {/* Profile Dropdown */}

                        {showDropdown && (

                            <div className="absolute right-0 top-full mt-3 w-64 bg-white border rounded-lg shadow-lg z-50">
                                <div className="p-4 border-b">
                                    <p className="font-semibold">{user?.username}</p>
                                    <p className="text-sm text-gray-500 break-all">{user?.email}</p>
                                </div>

                                <button type="button" onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50">
                                    Logout
                                </button>
                            </div>
                        )}

                    </div>

                ) : (

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700">
                        Login
                    </button>

                )}
            </div>
        </div>
    </div>
  )
}

export default Navbar