const mineflayer = require('mineflayer')

// --- CONFIGURATION ---
const config = {
  host: 'jakefruit.aternos.me', // Put Server IP here (e.g., 'play.myserver.com')
  port: 54782,       // Default is 25565
  username: 'player2424', // Username (if offline mode) or Email (if using Microsoft auth)
  version: '1.21.11',    // false = auto-detect. Or specify '1.20.1', '1.18', etc.
  auth: 'offline'    // Change to 'microsoft' if you have a real paid account
}

let bot

function createBot() {
  bot = mineflayer.createBot({
    host: config.host,
    port: config.port,
    username: config.username,
    version: config.version,
    auth: config.auth
  })

  // Event: When bot successfully joins
  bot.on('spawn', () => {
    console.log(`Bot joined as ${bot.username}!`)
    startAntiAfk()
  })

  // Event: Log chat messages to console
  bot.on('chat', (username, message) => {
    if (username === bot.username) return
    console.log(`${username}: ${message}`)
  })

  // Event: Log errors
  bot.on('error', (err) => {
    console.log(`Error: ${err.message}`)
  })

  // Event: When bot gets disconnected
  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 5 seconds...')
    setTimeout(createBot, 5000) // Reconnect logic
  })

  // Event: When bot gets kicked
  bot.on('kicked', (reason) => {
    console.log(`Kicked for: ${reason}`)
  })
}

// --- ANTI-AFK LOGIC ---
function startAntiAfk() {
  // Every 5 seconds, look around and jump
  setInterval(() => {
    if (!bot || !bot.entity) return

    // Random look direction
    const yaw = Math.random() * Math.PI - (0.5 * Math.PI)
    const pitch = Math.random() * Math.PI - (0.5 * Math.PI)
    
    bot.look(yaw, pitch, false)
    
    // Hop occasionally to prevent physics-based idle checks
    bot.setControlState('jump', true)
    setTimeout(() => {
        bot.setControlState('jump', false)
    }, 500)
    
  }, 5000) // Runs every 5000ms (5 seconds)
}

// Start the bot
createBot()