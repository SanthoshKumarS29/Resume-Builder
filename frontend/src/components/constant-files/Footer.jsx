import React from 'react'
import { AiOutlineOpenAI } from "react-icons/ai";
import { FaConnectdevelop } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
        <div className="bg-black text-white p-10 rounded-2xl my-2">
            <div className="container mx-auto text-center ">
                <h2 className="text-lg font-bold mb-4">Credits</h2>
                <div className="flex flex-col justify-between items-center">
                <div className="mb-4 space-y-4">
                    <p>Powered by:</p>
                    <div className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                        <AiOutlineOpenAI className="w-6 h-6"/>
                        <span>ChatGpt</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <FaConnectdevelop className="w-6 h-6"/>
                        <span>V2.dev</span>
                    </div>
                    </div>
                </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer