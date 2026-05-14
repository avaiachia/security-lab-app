'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Mission {
  id: number
  title: string
  description: string
  command: string
  reward: string
  completed: boolean
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert'
}

export default function Missions() {
  const [missions, setMissions] = useState<Mission[]>([])
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn')
    if (loggedIn !== 'true') {
      router.push('/')
      return
    }

    updateMissions()
  }, [router])

  const updateMissions = () => {
    const webCompleted = localStorage.getItem('web') === 'true'
    const ftpCompleted = localStorage.getItem('ftp') === 'true'
    const secureCompleted = localStorage.getItem('secure') === 'true'
    const level = localStorage.getItem('level') || 'Beginner'

    const allMissions: Mission[] = [
      {
        id: 1,
        title: 'Network Discovery',
        description: 'Scan the network to discover connected devices',
        command: 'scan',
        reward: '+10 XP',
        completed: false, // This is always available
        difficulty: 'Easy'
      },
      {
        id: 2,
        title: 'Port Scanning',
        description: 'Use nmap to scan for open ports on the network',
        command: 'nmap',
        reward: '+5 XP',
        completed: false, // This is always available
        difficulty: 'Easy'
      },
      {
        id: 3,
        title: 'Vulnerability Assessment',
        description: 'Scan targets for security vulnerabilities',
        command: 'vulnscan',
        reward: '+15 XP',
        completed: false, // This is always available
        difficulty: 'Medium'
      },
      {
        id: 4,
        title: 'Web Server Exploitation',
        description: 'Exploit a vulnerable web server to gain access',
        command: 'exploit 192.168.1.5',
        reward: 'FLAG + 20 XP + Web Hacker Badge',
        completed: webCompleted,
        difficulty: 'Medium'
      },
      {
        id: 5,
        title: 'FTP Server Breach',
        description: 'Breach an FTP server with anonymous login enabled',
        command: 'exploit 192.168.1.8',
        reward: 'FLAG + 20 XP + FTP Breaker Badge',
        completed: ftpCompleted,
        difficulty: 'Medium'
      },
      {
        id: 6,
        title: 'Level Advancement',
        description: 'Reach Intermediate level through XP accumulation',
        command: 'levelup',
        reward: 'Intermediate Level',
        completed: level === 'Intermediate' || level === 'Security Engineer',
        difficulty: 'Medium'
      },
      {
        id: 7,
        title: 'Secure Server Compromise',
        description: 'Bypass security measures and compromise the secure server',
        command: 'exploit 192.168.1.20',
        reward: 'FLAG + 30 XP + Secure Breacher Badge + Master Status',
        completed: secureCompleted,
        difficulty: 'Expert'
      },
      {
        id: 8,
        title: 'Security Engineer Certification',
        description: 'Achieve Security Engineer level',
        command: 'engineer',
        reward: 'Security Engineer Level + Access to Expert Missions',
        completed: level === 'Security Engineer',
        difficulty: 'Hard'
      }
    ]

    setMissions(allMissions)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400'
      case 'Medium': return 'text-yellow-400'
      case 'Hard': return 'text-orange-400'
      case 'Expert': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getDifficultyBg = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-900/20 border-green-500'
      case 'Medium': return 'bg-yellow-900/20 border-yellow-500'
      case 'Hard': return 'bg-orange-900/20 border-orange-500'
      case 'Expert': return 'bg-red-900/20 border-red-500'
      default: return 'bg-gray-900/20 border-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4 text-blue-400">
            🎯 Mission Control
          </h1>
          <p className="text-gray-300 mb-4">
            Complete security challenges to earn XP and unlock achievements
          </p>
          <button
            onClick={() => router.push('/')}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
          >
            ← Back Home
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {missions.map((mission) => (
            <div
              key={mission.id}
              className={`p-6 rounded-lg border-2 transition-all duration-300 ${
                mission.completed
                  ? 'bg-green-900/20 border-green-500'
                  : getDifficultyBg(mission.difficulty)
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold">
                  {mission.completed ? '✅ ' : '🎯 '}{mission.title}
                </h3>
                <span className={`text-sm font-medium px-2 py-1 rounded ${getDifficultyColor(mission.difficulty)}`}>
                  {mission.difficulty}
                </span>
              </div>

              <p className="text-gray-300 mb-4">{mission.description}</p>

              <div className="space-y-2 mb-4">
                <div className="text-sm">
                  <span className="text-blue-400">Command:</span>{' '}
                  <code className="bg-gray-800 px-2 py-1 rounded text-green-400">
                    {mission.command}
                  </code>
                </div>
                <div className="text-sm">
                  <span className="text-yellow-400">Reward:</span>{' '}
                  <span className="text-white">{mission.reward}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className={`text-sm ${mission.completed ? 'text-green-400' : 'text-gray-400'}`}>
                  {mission.completed ? 'Completed' : 'Available'}
                </span>
                <button
                  onClick={() => router.push('/lab')}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    mission.completed
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {mission.completed ? 'Practice Again' : 'Start Mission'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-purple-400">📋 Mission Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-300">
            <div>
              <h3 className="font-medium text-white mb-2">How to Complete Missions:</h3>
              <ul className="space-y-1">
                <li>• Navigate to the Lab terminal</li>
                <li>• Type the mission command</li>
                <li>• Follow the on-screen instructions</li>
                <li>• Earn XP and unlock achievements</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-white mb-2">Difficulty Levels:</h3>
              <ul className="space-y-1">
                <li><span className="text-green-400">Easy:</span> Basic commands and scanning</li>
                <li><span className="text-yellow-400">Medium:</span> Vulnerability exploitation</li>
                <li><span className="text-orange-400">Hard:</span> Level advancement challenges</li>
                <li><span className="text-red-400">Expert:</span> Advanced security bypass</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}