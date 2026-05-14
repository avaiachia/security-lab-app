'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Progress() {
  const [stats, setStats] = useState({
    username: 'Security Trainee',
    xp: 0,
    level: 'Beginner',
    rank: 'Beginner',
    web: false,
    ftp: false,
    secure: false
  })
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn')
    if (loggedIn !== 'true') {
      router.push('/')
      return
    }

    updateStats()
  }, [router])

  const updateStats = () => {
    const username = localStorage.getItem('username') || 'Security Trainee'
    const xp = parseInt(localStorage.getItem('xp') || '0')
    const level = localStorage.getItem('level') || 'Beginner'

    let rank = 'Beginner'
    if (xp >= 20) rank = 'Intermediate'
    if (xp >= 50) rank = 'Advanced'
    if (xp >= 100) rank = 'Security Engineer'
    if (xp >= 150) rank = 'Elite Hacker 🔥'

    const web = localStorage.getItem('web') === 'true'
    const ftp = localStorage.getItem('ftp') === 'true'
    const secure = localStorage.getItem('secure') === 'true'

    setStats({ username, xp, level, rank, web, ftp, secure })
  }

  const getXpProgress = () => {
    const { xp } = stats
    if (xp < 20) return { current: xp, next: 20, label: 'Intermediate' }
    if (xp < 50) return { current: xp, next: 50, label: 'Advanced' }
    if (xp < 100) return { current: xp, next: 100, label: 'Security Engineer' }
    if (xp < 150) return { current: xp, next: 150, label: 'Elite Hacker' }
    return { current: xp, next: xp + 50, label: 'Legend' }
  }

  const progress = getXpProgress()
  const progressPercent = Math.min((progress.current / progress.next) * 100, 100)

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4 text-blue-400">
            Progress Dashboard
          </h1>
          <button
            onClick={() => router.push('/')}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
          >
            ← Back Home
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Section */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-green-400">👤 Profile</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Username:</span>
                <span className="text-white font-medium">{stats.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Level:</span>
                <span className="text-yellow-400 font-medium">{stats.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Rank:</span>
                <span className="text-purple-400 font-medium">{stats.rank}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">XP:</span>
                <span className="text-blue-400 font-medium">{stats.xp}</span>
              </div>
            </div>
          </div>

          {/* XP Progress */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">⚡ Experience Progress</h2>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Current XP: {progress.current}</span>
                <span>Next: {progress.label} ({progress.next} XP)</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              {progress.next - progress.current} XP needed for next rank
            </p>
          </div>

          {/* Achievements */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4 text-yellow-400">🏅 Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg border-2 ${stats.web ? 'border-green-500 bg-green-900/20' : 'border-gray-600 bg-gray-700/20'}`}>
                <div className="text-center">
                  <div className="text-3xl mb-2">{stats.web ? '✅' : '🔒'}</div>
                  <h3 className="font-semibold mb-1">Web Hacker</h3>
                  <p className="text-sm text-gray-300">Exploit web server vulnerability</p>
                  <p className="text-xs text-green-400 mt-1">+20 XP</p>
                </div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${stats.ftp ? 'border-green-500 bg-green-900/20' : 'border-gray-600 bg-gray-700/20'}`}>
                <div className="text-center">
                  <div className="text-3xl mb-2">{stats.ftp ? '✅' : '🔒'}</div>
                  <h3 className="font-semibold mb-1">FTP Breaker</h3>
                  <p className="text-sm text-gray-300">Breach FTP server</p>
                  <p className="text-xs text-green-400 mt-1">+20 XP</p>
                </div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${stats.secure ? 'border-red-500 bg-red-900/20' : 'border-gray-600 bg-gray-700/20'}`}>
                <div className="text-center">
                  <div className="text-3xl mb-2">{stats.secure ? '🔥' : '🔒'}</div>
                  <h3 className="font-semibold mb-1">Secure Breacher</h3>
                  <p className="text-sm text-gray-300">Compromise secure server</p>
                  <p className="text-xs text-green-400 mt-1">+30 XP</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4 text-purple-400">📊 Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{stats.xp}</div>
                <div className="text-sm text-gray-300">Total XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">
                  {[stats.web, stats.ftp, stats.secure].filter(Boolean).length}
                </div>
                <div className="text-sm text-gray-300">Badges Earned</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {stats.rank === 'Elite Hacker 🔥' ? '5' :
                   stats.rank === 'Security Engineer' ? '4' :
                   stats.rank === 'Advanced' ? '3' :
                   stats.rank === 'Intermediate' ? '2' : '1'}
                </div>
                <div className="text-sm text-gray-300">Rank Level</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">
                  {stats.secure ? 'Master' : stats.ftp || stats.web ? 'Advanced' : 'Beginner'}
                </div>
                <div className="text-sm text-gray-300">Skill Level</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}