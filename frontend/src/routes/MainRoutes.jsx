import React from 'react'

import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom';
import { checkAuth } from '../stateHanlder/feature/auth/authSlice';

import Home from '../components/contents/Home';
import Login from '../components/pages/Login';
import Register from '../components/pages/Register';
import OtpVerify from '../components/pages/OtpVerify';
import Cover from '../components/Resume/wrapper/Cover';
import DisplayResume from '../components/groupResume/DisplayResume';
import ProtectedRoutes from './ProtectedRoutes';

const MainRoutes = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(checkAuth());
    }, [dispatch]);

    return (
        <div>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/otp-verify' element={<OtpVerify />} />
                <Route path='/resumebuilder/:templateId' element={
                    <ProtectedRoutes>
                        <Cover />
                    </ProtectedRoutes>
                } />
                <Route path='/viewtemplates' element={<DisplayResume />} />
            </Routes>
        </div>
    )
}

export default MainRoutes
