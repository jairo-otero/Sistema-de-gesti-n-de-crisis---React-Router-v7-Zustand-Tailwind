import { create } from 'zustand'
import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:3001'

export const useGameStore = create((set, get) => ({
  // State
  socket: null,
  connected: false,
  roomId: null,
  playerName: '',
  role: null, // 'monitor' | 'technician'
  phase: 'waiting', // 'waiting' | 'playing' | 'gameover' | 'won'
  metrics: {
    maliciousTraffic: 0,
    encryptedFiles: 0,
    failedLogins: 0,
    crisisLevel: 0
  },
  actionCodes: {},
  logs: [],
  error: null,

  // Actions
  connect: (playerName, roomId, role) => {
    const { disconnect } = get()
    disconnect()

    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling']
    })

    socket.on('connect', () => {
      console.log('Connected to server')
      set({ connected: true, socket, error: null })
      
      // Join room - send playerName with join-room event
      socket.emit('join-room', { roomId, role, playerName })
    })

    socket.on('disconnect', () => {
      console.log('Disconnected from server')
      set({ connected: false })
    })

    socket.on('connect_error', (err) => {
      console.error('Connection error:', err)
      set({ error: 'No se pudo conectar al servidor', connected: false })
    })

    // Room events
    socket.on('joined', (data) => {
      set({ 
        roomId: data.roomId, 
        playerName: data.playerName,
        role: data.role,
        phase: 'waiting',
        metrics: { maliciousTraffic: 0, encryptedFiles: 0, failedLogins: 0, crisisLevel: 0 },
        actionCodes: {},
        logs: [data.message]
      })
    })

    socket.on('game-start', (data) => {
      const { logs } = get()
      set({ 
        phase: 'playing',
        logs: [...logs, data.message]
      })
    })

    // Game state updates
    socket.on('state-update', (data) => {
      set({
        phase: data.phase,
        metrics: data.metrics,
        actionCodes: data.actionCodes,
        logs: data.logs
      })
    })

    socket.on('action-result', (data) => {
      const { logs } = get()
      set({ logs: [...logs, data.message] })
    })

    socket.on('game-over', (data) => {
      const { logs } = get()
      set({ 
        phase: 'gameover',
        logs: [...logs, data.message]
      })
    })

    socket.on('game-won', (data) => {
      const { logs } = get()
      set({ 
        phase: 'won',
        logs: [...logs, data.message]
      })
    })

    socket.on('error', (data) => {
      set({ error: data.message })
    })

    set({ socket, playerName, roomId, role })
  },

  disconnect: () => {
    const { socket } = get()
    if (socket) {
      socket.disconnect()
      set({ 
        socket: null, 
        connected: false, 
        roomId: null, 
        playerName: '', 
        role: null,
        phase: 'waiting',
        metrics: { maliciousTraffic: 0, encryptedFiles: 0, failedLogins: 0, crisisLevel: 0 },
        actionCodes: {},
        logs: [],
        error: null
      })
    }
  },

  executeAction: (actionCode) => {
    const { socket, roomId } = get()
    if (socket && roomId) {
      socket.emit('action', { roomId, code: actionCode })
    }
  },

  clearError: () => set({ error: null })
}))