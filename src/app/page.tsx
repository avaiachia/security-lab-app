'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn')
    if (loggedIn === 'true') {
      setIsLoggedIn(true)
    }
  }, [])

  const handleLogin = () => {
    localStorage.setItem('loggedIn', 'true')
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('loggedIn')
    setIsLoggedIn(false)
  }

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-blue-400">
              Cybersecurity Practice Lab
            </h1>
            <p className="text-xl text-gray-300">
              Welcome back, Security Engineer
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-semibold mb-2 text-green-400">Terminal Lab</h3>
              <p className="text-gray-300 mb-4">Practice security commands in an interactive terminal</p>
              <button
                onClick={() => router.push('/lab')}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-medium"
              >
                Enter Lab
              </button>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-semibold mb-2 text-yellow-400">Progress</h3>
              <p className="text-gray-300 mb-4">Track your achievements and XP</p>
              <button
                onClick={() => router.push('/progress')}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white font-medium"
              >
                View Progress
              </button>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-semibold mb-2 text-purple-400">Missions</h3>
              <p className="text-gray-300 mb-4">Complete security challenges</p>
              <button
                onClick={() => router.push('/missions')}
                className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded text-white font-medium"
              >
                View Missions
              </button>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded text-white font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Cybersecurity Practice Lab
        </h1>
        <p className="text-gray-300 text-center mb-8">
          Access the interactive security training platform
        </p>

        <div className="space-y-4">
          <div className="text-center">
            <button
              onClick={handleLogin}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded text-white font-medium text-lg w-full"
            >
              🔓 Login to Access
            </button>
          </div>

          <div className="text-center text-gray-400">
            <p>Features:</p>
            <ul className="text-sm mt-2 space-y-1">
              <li>• Interactive command terminal</li>
              <li>• XP and achievement system</li>
              <li>• Security mission challenges</li>
              <li>• Progress tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}