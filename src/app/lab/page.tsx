'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

interface Command {
  input: string
  output: string
  timestamp: Date
}

export default function Lab() {
  const [command, setCommand] = useState('')
  const [output, setOutput] = useState('')
  const [commandHistory, setCommandHistory] = useState<Command[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [isTyping, setIsTyping] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem('loggedIn')
    if (loggedIn !== 'true') {
      router.push('/')
      return
    }

    // Focus input on mount
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [router])

  const commands = [
    "help", "scan", "nmap", "vulnscan", "targets", "exploit 192.168.1.5",
    "exploit 192.168.1.8", "exploit 192.168.1.20", "missions", "xp",
    "rank", "profile", "status", "save", "reset", "clear", "logout"
  ]

  const typeOutput = (text: string, speed: number = 20) => {
    return new Promise<void>((resolve) => {
      setIsTyping(true)
      setOutput('')
      let i = 0
      const interval = setInterval(() => {
        setOutput(prev => prev + text.charAt(i))
        i++
        if (i >= text.length) {
          clearInterval(interval)
          setIsTyping(false)
          resolve()
        }
      }, speed)
    })
  }

  const runCommand = async (cmd: string) => {
    const trimmedCmd = cmd.toLowerCase().trim()
    let response = ''

    switch (trimmedCmd) {
      case 'ipconfig':
        response = 'IP Address: 192.168.1.10<br>Subnet Mask: 255.255.255.0<br>Default Gateway: 192.168.1.1'
        break

      case 'whoami':
        response = 'USER\\SecurityEngineer'
        break

      case 'help':
        response = `Available Commands:<br><br>
Basic Commands:<br>
ipconfig - Show IP configuration<br>
whoami - Show current user<br>
help - Show commands<br><br>
Scanning Commands:<br>
scan - Scan network<br>
nmap - Scan ports<br>
vulnscan - Scan vulnerabilities<br><br>
Attack Commands:<br>
targets - Show available targets<br>
exploit 192.168.1.5 - Attack Web Server<br>
exploit 192.168.1.8 - Attack FTP Server<br>
exploit 192.168.1.20 - Secure Server (Locked)<br><br>
Level Commands:<br>
levelup - Intermediate Level<br>
engineer - Security Engineer Level<br><br>
Game Commands:<br>
missions - Show available missions<br>
xp - Show experience<br>
rank - Show hacker rank<br>
profile - Show hacker profile<br>
setname [name] - Set hacker name<br>
badges - Show achievements<br>
status - Show system status<br>
save - Save progress<br>
reset - Reset progress<br><br>
Security Commands:<br>
login - Access system<br>
logout - Exit system<br><br>
System Commands:<br>
clear - Clear screen`
        break

      case 'scan':
        const currentXp = parseInt(localStorage.getItem('xp') || '0')
        localStorage.setItem('xp', (currentXp + 10).toString())
        response = `Scanning Network...<br>
192.168.1.1 - Router<br>
192.168.1.5 - Laptop<br>
192.168.1.8 - Phone<br><br>
🎯 +10 XP Earned!`
        break

      case 'nmap':
        response = 'Scanning Ports...<br>Port 80 - Open<br>Port 443 - Open<br>Port 22 - Closed<br>Port 21 - Closed'
        break

      case 'attack':
        response = 'Launching attack simulation...<br>Connecting...<br>Firewall detected<br>Attack blocked'
        break

      case 'levelup':
        localStorage.setItem('level', 'Intermediate')
        response = 'Congratulations! Level Up → Intermediate'
        break

      case 'engineer':
        localStorage.setItem('level', 'Security Engineer')
        response = '🔥 Level Up → Security Engineer'
        break

      case 'vulnscan':
        response = `Scanning for vulnerabilities...<br><br>
Target: 192.168.1.5<br>
Open Port: 80 (HTTP)<br>
Vulnerability Found: Outdated Apache Server<br>
Severity: Medium<br><br>
Target: 192.168.1.8<br>
Open Port: 21 (FTP)<br>
Vulnerability Found: Anonymous Login Enabled<br>
Severity: High`
        break

      case 'targets':
        response = `Available Targets:<br><br>
192.168.1.5 - Web Server<br>
Status: Vulnerable<br>
Port: 80 Open<br><br>
192.168.1.8 - FTP Server<br>
Status: Highly Vulnerable<br>
Port: 21 Open<br><br>
192.168.1.20 - Secure Server<br>
Status: Locked 🔐<br>
Required Level: Security Engineer<br><br>
Type 'exploit 192.168.1.5' to attack`
        break

      case 'exploit 192.168.1.5':
        localStorage.setItem('web', 'true')
        const webXp = parseInt(localStorage.getItem('xp') || '0')
        localStorage.setItem('xp', (webXp + 20).toString())
        response = `Connecting to 192.168.1.5...<br>
Exploiting Apache vulnerability...<br>
Access Granted!<br><br>
Flag Captured: FLAG{WEB_ACCESS_GRANTED}<br><br>
🏅 Badge Unlocked: Web Hacker<br>
🎯 +20 XP Earned`
        break

      case 'exploit 192.168.1.8':
        localStorage.setItem('ftp', 'true')
        const ftpXp = parseInt(localStorage.getItem('xp') || '0')
        localStorage.setItem('xp', (ftpXp + 20).toString())
        await typeOutput(`Connecting to FTP Server...<br>
Anonymous Login Enabled...<br>
Access Granted!<br><br>
Flag Captured: FLAG{FTP_BREACHED}<br><br>
🏅 Badge Unlocked: FTP Breaker<br>
🎯 +20 XP Earned`)
        return

      case 'exploit 192.168.1.20':
        const level = localStorage.getItem('level')
        if (level === 'Security Engineer') {
          localStorage.setItem('secure', 'true')
          const secureXp = parseInt(localStorage.getItem('xp') || '0')
          localStorage.setItem('xp', (secureXp + 30).toString())
          response = `Connecting to Secure Server...<br>
Bypassing firewall...<br>
Privilege escalation...<br>
Access Granted 🔓<br><br>
FLAG{SECURE_SERVER_COMPROMISED}<br><br>
🔥 Badge Unlocked: Secure Breacher<br>
🎯 +30 XP Earned`
        } else {
          response = 'Access Denied 🔐<br>Required Level: Security Engineer'
        }
        break

      case 'missions':
        response = `🎯 Available Missions:<br><br>
Mission 1: Network Discovery<br>
Use: scan<br>
Reward: +Experience<br><br>
Mission 2: Port Scanning<br>
Use: nmap<br>
Reward: +Experience<br><br>
Mission 3: Vulnerability Scan<br>
Use: vulnscan<br>
Reward: +Experience<br><br>
Mission 4: Exploit Web Server<br>
Use: exploit 192.168.1.5<br>
Reward: FLAG<br><br>
Mission 5: Breach Secure Server<br>
Use: exploit 192.168.1.20<br>
Reward: Master Hacker Status 🔥`
        break

      case 'xp':
        const xp = localStorage.getItem('xp') || '0'
        response = `⚡ Experience Points: ${xp}`
        break

      case 'rank':
        const rankXp = parseInt(localStorage.getItem('xp') || '0')
        let rank = 'Beginner'
        if (rankXp >= 20) rank = 'Intermediate'
        if (rankXp >= 50) rank = 'Advanced'
        if (rankXp >= 100) rank = 'Security Engineer'
        if (rankXp >= 150) rank = 'Elite Hacker 🔥'
        response = `🏆 Rank: ${rank}<br>XP: ${rankXp}`
        break

      case 'setname':
        if (cmd.includes(' ')) {
          const name = cmd.split(' ').slice(1).join(' ')
          localStorage.setItem('username', name)
          response = `✅ Hacker Name Set:<br><br>Welcome, ${name} 🔥`
        } else {
          response = 'Usage: setname [your name]'
        }
        break

      case 'profile':
        const username = localStorage.getItem('username') || 'Security Trainee'
        const profileXp = localStorage.getItem('xp') || '0'
        const profileLevel = localStorage.getItem('level') || 'Beginner'
        let profileRank = 'Beginner'
        if (parseInt(profileXp) >= 20) profileRank = 'Intermediate'
        if (parseInt(profileXp) >= 50) profileRank = 'Advanced'
        if (parseInt(profileXp) >= 100) profileRank = 'Security Engineer'
        if (parseInt(profileXp) >= 150) profileRank = 'Elite Hacker 🔥'
        response = `👤 Hacker Profile<br><br>
Username: ${username}<br>
Level: ${profileLevel}<br>
Rank: ${profileRank}<br>
XP: ${profileXp}<br><br>
Status: Active 🔥`
        break

      case 'badges':
        const web = localStorage.getItem('web')
        const ftp = localStorage.getItem('ftp')
        const secure = localStorage.getItem('secure')
        response = `🏅 Hacker Badges<br><br>
Web Hacker: ${web ? 'Unlocked ✅' : 'Locked 🔒'}<br>
FTP Breaker: ${ftp ? 'Unlocked ✅' : 'Locked 🔒'}<br>
Secure Breacher: ${secure ? 'Unlocked 🔥' : 'Locked 🔒'}`
        break

      case 'reset':
        localStorage.clear()
        response = `⚠️ System Reset Complete<br><br>
All progress cleared<br>
Restart your hacking journey 🔥`
        break

      case 'save':
        response = `💾 Progress Saved Successfully<br>
Your hacking progress is secure`
        break

      case 'status':
        const statusUsername = localStorage.getItem('username') || 'Security Trainee'
        const statusXp = localStorage.getItem('xp') || '0'
        const statusLevel = localStorage.getItem('level') || 'Beginner'
        const statusWeb = localStorage.getItem('web')
        const statusFtp = localStorage.getItem('ftp')
        const statusSecure = localStorage.getItem('secure')
        response = `🖥️ SYSTEM STATUS<br><br>
👤 User: ${statusUsername}<br>
🎖 Level: ${statusLevel}<br>
⚡ XP: ${statusXp}<br><br>
🌐 Network Status: Online<br>
🛡 Firewall: Active<br><br>
🏅 Badges:<br>
Web Hacker: ${statusWeb ? '✅ Breached' : '🔒 Locked'}<br>
FTP Breaker: ${statusFtp ? '✅ Breached' : '🔒 Locked'}<br>
Secure Breacher: ${statusSecure ? '🔥 Compromised' : '🔒 Locked'}`
        break

      case 'logout':
        localStorage.removeItem('loggedIn')
        router.push('/')
        return

      case 'clear':
        setCommandHistory([])
        setOutput('')
        return

      default:
        response = 'Command not recognized'
    }

    if (response) {
      await typeOutput(response)
    }

    // Add to history
    const newCommand: Command = {
      input: cmd,
      output: response,
      timestamp: new Date()
    }
    setCommandHistory(prev => [...prev, newCommand])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!command.trim() || isTyping) return

    await runCommand(command)
    setCommand('')
    setHistoryIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setCommand(commandHistory[commandHistory.length - 1 - newIndex].input)
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setCommand(commandHistory[commandHistory.length - 1 - newIndex].input)
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setCommand('')
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const value = command.toLowerCase()
      const match = commands.find(cmd => cmd.startsWith(value))
      if (match) {
        setCommand(match)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-blue-400 mb-2">
            Cybersecurity Practice Lab
          </h1>
          <div className="flex justify-between items-center">
            <p className="text-gray-300">Interactive Security Terminal</p>
            <button
              onClick={() => router.push('/')}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded text-sm"
            >
              ← Back Home
            </button>
          </div>
        </header>

        <div className="bg-black rounded-lg p-4 font-mono text-sm mb-4 min-h-96">
          <div className="mb-4 text-green-400">
            Welcome to the Security Terminal. Type 'help' for available commands.
          </div>

          {commandHistory.map((cmd, index) => (
            <div key={index} className="mb-2">
              <div className="text-blue-400">
                security-lab@user:~$ {cmd.input}
              </div>
              <div
                className="text-green-400 ml-4 whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: cmd.output }}
              />
            </div>
          ))}

          <div className="flex items-center">
            <span className="text-blue-400 mr-2">security-lab@user:~$</span>
            <form onSubmit={handleSubmit} className="flex-1">
              <input
                ref={inputRef}
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isTyping}
                className="bg-transparent border-none outline-none text-green-400 flex-1 font-mono"
                placeholder="Type command..."
              />
            </form>
          </div>

          {isTyping && (
            <div className="text-green-400 ml-4">
              <span dangerouslySetInnerHTML={{ __html: output }} />
              <span className="animate-pulse">█</span>
            </div>
          )}
        </div>

        <div className="text-center text-gray-400 text-sm">
          Use ↑↓ arrows for history • Tab for autocomplete • Type 'help' for commands
        </div>
      </div>
    </div>
  )
}