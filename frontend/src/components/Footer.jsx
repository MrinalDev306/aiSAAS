import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500">
    <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
        <div className="md:max-w-96">
            <img className='h-20' src={assets.logo} alt="logo" />
           
            <p className="mt-6 text-sm">
                Experience the power of AI with CodeZeroAi <br />Created by  ROSE. <br /><span className=''>Saurabh Kumar Singh(frontend)</span> <br /><span>Mirnal Devnath(backend)</span> <br />
                <span>Maniraj Tiwari(presentation)</span> <br />
                <span>Contributors.</span><br />
                <span>Utkarsh Mishra,Vidyanshu Mishra,Mansi Jaiswal</span>
               
            </p>
        </div>
        <div className="flex-1 flex items-start md:justify-end gap-20">
            <div>
                <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
                <ul className="text-sm space-y-2">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About us</a></li>
                    <li><a href="#">Contact us</a></li>
                    <li><a href="#">Privacy policy</a></li>
                </ul>
            </div>
            <div>
                <h2 className="font-semibold text-gray-800 mb-5"> 🚀 Stay ahead — subscribe to CodeZeroAI today!</h2>
                <div className="text-sm space-y-2">
                    <p>CodeZeroAI is an innovative platform focused on simplifying artificial intelligence and coding for everyone. It helps learners, developers, and businesses leverage AI tools, automation, and coding solutions to boost productivity and creativity</p>
                    <div className="flex items-center gap-2 pt-4">
                        <input className="border border-gray-500/30 placeholder-gray-500 focus:ring-2 ring-indigo-600 outline-none w-full max-w-64 h-9 rounded px-2" type="email" placeholder="Enter your email"/>
                        <button className="bg-orange-500 w-24 h-9 text-white rounded">subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
</footer>
  )
}

export default Footer
