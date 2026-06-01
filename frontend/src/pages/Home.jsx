import React from 'react'
import FileUpload from './components/FileUpload'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <h1 className="text-4xl font-bold mb-8">
        AI Notes Analyzer
      </h1>

      <FileUpload />

    </div>
  )
}

export default Home
