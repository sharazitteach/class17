import React from 'react'

const page = () => {
  return (
    <div>
      <div className="bg-indigo-100 min-h-screen">
      <div className="bg-indigo-600 text-white p-3 flex justify-between">
        <h1>Edu Site</h1>
        <div>
          <a href="#" className="mr-2">Home</a>
          <a href="#">Courses</a>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center p-6">
        <div className="flex-1 p-4">
          <h2 className="text-xl mb-2">Online Learning</h2>
          <p>Study from anywhere in the world.</p>
        </div>
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Online" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center p-6 bg-white">
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Library" />
        </div>
        <div className="flex-1 p-4">
          <h2 className="text-xl mb-2">Access Resources</h2>
          <p>Books, notes, and lectures all in one place.</p>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center p-6">
        <div className="flex-1 p-4">
          <h2 className="text-xl mb-2">Expert Teachers</h2>
          <p>Learn with the help of professionals.</p>
        </div>
        <div className="flex-1 p-4">
          <img src="/shari.jpg" alt="Teacher" />
        </div>
      </div>
    </div>
    </div>
  )
}

export default page
