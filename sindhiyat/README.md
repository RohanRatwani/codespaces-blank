# Sindhiyat - Sindhi Community Portal

A full-stack web project celebrating Sindhi culture, heritage, and community.

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** PHP
- **Database:** MySQL

## Project Structure
```
sindhiyat/
├── index.php          # Home page
├── history.php        # History page
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   └── script.js      # Client-side JavaScript
├── php/
│   ├── config.php     # Database configuration
│   ├── functions.php  # Common PHP functions
│   └── process_support.php # Support form handler
└── db/
    └── schema.sql     # Database schema
```

## Features
- **Home Page:** Overview with sections on Cultural Heritage, Learning, Community Forums, and Support Us
- **History Page:** Detailed history of the Sindhi community
- **Responsive Design:** Mobile-friendly layout
- **Support Form:** Collect donations and volunteer requests
- **Modular Code:** Easy to extend with additional pages

## Setup Instructions

### Prerequisites
- Web server (Apache/Nginx)
- PHP 7.4 or higher
- MySQL 5.7 or higher

### Installation

1. **Clone/Download the project:**
   ```bash
   cd /path/to/your/web/root
   # Copy the sindhiyat folder here
   ```

2. **Set up MySQL database:**
   ```bash
   mysql -u root -p < sindhiyat/db/schema.sql
   ```

3. **Configure database connection:**
   Edit `sindhiyat/php/config.php` with your database credentials:
   ```php
   $host = 'localhost';
   $dbname = 'sindhiyat';
   $username = 'your_username';
   $password = 'your_password';
   ```

4. **Start your web server:**
   - If using Apache, ensure the `sindhiyat` folder is in your web root
   - If using PHP's built-in server: `php -S localhost:8000 -t sindhiyat`

5. **Access the site:**
   Open your browser and go to `http://localhost/sindhiyat` (or your configured URL)

## Database Tables
- `users` - For future user authentication
- `forum_posts` - For future community forum functionality
- `support_requests` - Stores donation and volunteer requests

## Future Enhancements
- User authentication system
- Community forums
- Sindhi AI learning tools
- Language translator
- Event management
- Payment integration for donations

## Contributing
This project is designed to be modular. Additional pages and features can be added by:
1. Creating new PHP files in the root directory
2. Adding corresponding CSS styles
3. Extending the database schema as needed
4. Updating the navigation menu

## License
This project is created for educational and community purposes. Feel free to use and modify as needed.

## Contact
For questions or contributions, please reach out to the Sindhi community organizations.
