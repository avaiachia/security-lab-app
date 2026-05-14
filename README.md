# Cybersecurity Practice Lab

An interactive Next.js application for learning cybersecurity concepts through hands-on terminal-based challenges.

## Features

- **Interactive Terminal**: Command-line interface for executing security commands
- **XP System**: Earn experience points for completing challenges
- **Achievement Badges**: Unlock badges for different security accomplishments
- **Progress Tracking**: Monitor your advancement through ranks and levels
- **Mission System**: Complete various security challenges and missions
- **Persistent Progress**: Save your progress locally in the browser

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Login**: Click the login button on the home page to access the lab
2. **Terminal Lab**: Use the interactive terminal to execute security commands
3. **Commands**: Type `help` in the terminal to see available commands
4. **Missions**: Complete challenges to earn XP and unlock achievements
5. **Progress**: Track your advancement on the Progress page

## Available Commands

### Basic Commands
- `help` - Show all available commands
- `ipconfig` - Display IP configuration
- `whoami` - Show current user
- `clear` - Clear the terminal screen

### Scanning Commands
- `scan` - Scan network for devices (+10 XP)
- `nmap` - Scan ports on targets
- `vulnscan` - Scan for vulnerabilities

### Attack Commands
- `targets` - Show available targets
- `exploit 192.168.1.5` - Attack web server (+20 XP + Badge)
- `exploit 192.168.1.8` - Attack FTP server (+20 XP + Badge)
- `exploit 192.168.1.20` - Attack secure server (+30 XP + Badge, requires Security Engineer level)

### Level Commands
- `levelup` - Advance to Intermediate level
- `engineer` - Advance to Security Engineer level

### Game Commands
- `missions` - Show available missions
- `xp` - Show current experience points
- `rank` - Show current hacker rank
- `profile` - Show hacker profile
- `setname [name]` - Set your hacker name
- `badges` - Show earned achievements
- `status` - Show system status
- `save` - Save progress
- `reset` - Reset all progress

### Security Commands
- `login` - Access the system
- `logout` - Exit the system

## Ranks and Progression

- **Beginner**: 0-19 XP
- **Intermediate**: 20-49 XP
- **Advanced**: 50-99 XP
- **Security Engineer**: 100-149 XP
- **Elite Hacker**: 150+ XP

## Badges

- **Web Hacker**: Successfully exploit web server
- **FTP Breaker**: Breach FTP server
- **Secure Breacher**: Compromise secure server

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React hooks with localStorage

## Educational Purpose

This application is designed for educational purposes to teach basic cybersecurity concepts including:

- Network scanning and reconnaissance
- Vulnerability assessment
- Basic exploitation techniques
- Security best practices
- Command-line interface usage

**Disclaimer**: This is a simulation for learning purposes only. Do not use these techniques on real systems without authorization.

## License

This project is for educational purposes. Use responsibly.