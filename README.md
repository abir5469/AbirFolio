# Portfolio CV - Contact Form

A modern portfolio website with a working contact form connected to MySQL database.

## Features

- ✅ Responsive design with modern UI
- ✅ Working contact form with database storage
- ✅ MySQL database integration
- ✅ Form validation and error handling
- ✅ Real-time status messages
- ✅ Dark/light theme toggle

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- MySQL user with CREATE privileges

## Installation

1. **Clone or download the project**
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure database:**
   - Edit `config.js` with your MySQL credentials
   - Make sure MySQL server is running

4. **Setup database:**
   ```bash
   npm run setup-db
   ```

5. **Start the server:**
   ```bash
   npm start
   ```

6. **Open in browser:**
   - Frontend: `http://localhost:3000` (or open `index.html` directly)
   - Backend API: `http://localhost:3000`

## Database Configuration

Edit `config.js` to match your MySQL setup:

```javascript
module.exports = {
  database: {
    host: 'localhost',      // Your MySQL host
    user: 'root',          // Your MySQL username
    password: '8482',      // Your MySQL password
    database: 'portfolio', // Database name
    port: 3306            // MySQL port
  }
};
```

## API Endpoints

- `POST /contact` - Submit contact form
- `GET /health` - Server health check

## Troubleshooting

### Contact form not working?

1. **Check if server is running:**
   ```bash
   npm start
   ```

2. **Verify database connection:**
   ```bash
   npm run setup-db
   ```

3. **Check browser console for errors**

4. **Verify MySQL is running and accessible**

### Common Issues

- **"Cannot connect to MySQL"**: Check if MySQL service is running
- **"Access denied"**: Verify username/password in config.js
- **"Database doesn't exist"**: Run `npm run setup-db`
- **"Table doesn't exist"**: Run `npm run setup-db`

## Development

For development with auto-restart:
```bash
npm run dev
```

## Project Structure

```
PORTFOLIO CV/
├── index.html          # Main portfolio page
├── style.css           # Styles and animations
├── script.js           # Frontend JavaScript
├── server.js           # Express server
├── config.js           # Database configuration
├── setup-database.js   # Database setup script
├── package.json        # Dependencies and scripts
└── images/             # Portfolio images
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Styling**: Custom CSS with modern animations
- **Icons**: Font Awesome

## License

ISC License 