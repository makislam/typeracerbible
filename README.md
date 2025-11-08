# TypeRacer Bible 📖⚡

A multiplayer typing game featuring Bible scripture quotes. Test your typing speed and accuracy while memorizing God's Word with friends!

## Features

- 🎮 **Real-time Multiplayer** - Race against friends in the same room
- 📖 **Bible Verses** - Type scripture from various books of the Bible
- 📊 **Live Statistics** - Track WPM, accuracy, and progress in real-time
- 👥 **Multiple Players** - Support for multiple players in the same game room
- 🏆 **Results Screen** - See rankings and detailed stats after each race
- 🎨 **Beautiful UI** - Modern, responsive design with smooth animations
- 🔄 **Quick Restart** - Race again with a new verse instantly

## Tech Stack

- **Frontend**: React.js, Socket.io-client
- **Backend**: Node.js, Express, Socket.io
- **Styling**: Pure CSS with modern gradients and animations

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/makislam/typeracerbible.git
   cd typeracerbible
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   
   This command installs dependencies for both the server and client.

   Alternatively, you can install them separately:
   ```bash
   # Install server dependencies
   npm install

   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

## Running the Application

### Option 1: Run both server and client together (Recommended)

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:3001`
- React frontend on `http://localhost:3000`

### Option 2: Run server and client separately

**Terminal 1 - Start the backend server:**
```bash
npm start
```

**Terminal 2 - Start the React frontend:**
```bash
npm run client
```

## How to Play

1. **Open the app** in your browser at `http://localhost:3000`

2. **Enter your details:**
   - Your name (this will be visible to other players)
   - A room code (create a new one or join an existing room)

3. **Share the room code** with friends so they can join the same game

4. **Wait for players** to join in the waiting room

5. **Start the game** when everyone is ready

6. **Type the verse** as fast and accurately as you can!
   - Your progress is shown in real-time
   - WPM (Words Per Minute) is calculated as you type
   - Accuracy percentage is tracked

7. **View results** after everyone finishes

8. **Race again** with a new verse by clicking "Race Again"

## Game Mechanics

- **WPM Calculation**: Based on standard typing test metrics (word = 5 characters)
- **Accuracy**: Percentage of correctly typed characters
- **Progress**: Real-time percentage of verse completion
- **Multiplayer Sync**: All players see live updates of each other's progress

## Project Structure

```
typeracerbible/
├── server.js                 # Backend server with Socket.io
├── bible-quotes.json         # Collection of Bible verses
├── package.json             # Server dependencies
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Game.js          # Main game container
│   │   │   ├── WaitingRoom.js   # Pre-game lobby
│   │   │   ├── TypingArea.js    # Main typing interface
│   │   │   ├── PlayerList.js    # Live player stats
│   │   │   ├── Results.js       # Post-game results
│   │   │   └── *.css           # Component styles
│   │   ├── App.js              # Landing page & routing
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json            # Client dependencies
└── README.md
```

## Customization

### Adding More Bible Verses

Edit `bible-quotes.json` to add more verses:

```json
{
  "id": 21,
  "text": "Your verse text here",
  "reference": "Book Chapter:Verse"
}
```

### Changing Port Numbers

- **Backend**: Edit `PORT` in `server.js` (default: 3001)
- **Frontend**: React runs on port 3000 by default
- Update proxy in `client/package.json` if you change the backend port

## Troubleshooting

### Issue: Cannot connect to server

**Solution**: Make sure the backend server is running on port 3001
```bash
npm start
```

### Issue: Port already in use

**Solution**: Kill the process using the port or change the port number

### Issue: Dependencies not installed

**Solution**: Run the install command again
```bash
npm run install-all
```

### Issue: WebSocket connection failed

**Solution**: Ensure both frontend and backend are running and CORS is properly configured

## Building for Production

1. **Build the React app:**
   ```bash
   cd client
   npm run build
   ```

2. **Serve the built files** through your Node.js server or deploy separately

## Contributing

Contributions are welcome! Feel free to:
- Add more Bible verses
- Improve the UI/UX
- Add new features (leaderboards, difficulty levels, etc.)
- Fix bugs

## License

This project is licensed under the MIT License.

## Acknowledgments

- Bible verses are from various translations
- Built with ❤️ for the Christian community
- Inspired by TypeRacer and a love for Scripture

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**"Your word is a lamp for my feet, a light on my path."** - Psalm 119:105

Enjoy racing through Scripture! 🙏⚡
