# Tumaini CBO Website

A modern, responsive website for The Tumaini CBO - a community-based organization committed to nourishing children, supporting education, and empowering families in Mathare, Nairobi.

## 🌟 Features

### Frontend
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Elements**: Animated counters, smooth scrolling, hover effects
- **Contact Form**: Fully validated form with real-time error messages
- **Accessibility**: ARIA labels and semantic HTML
- **Performance**: Optimized images and CSS animations

### Backend
- **Express.js Server**: Fast and lightweight Node.js framework
- **Email Notifications**: Automated email confirmations for submissions
- **Form Validation**: Server-side validation for security
- **RESTful API**: Extensible API structure for future features
- **CORS Support**: Cross-Origin Resource Sharing enabled

## 🎨 Tech Stack

### Frontend
- HTML5
- CSS3 with CSS Variables and Grid/Flexbox
- Vanilla JavaScript (no frameworks)
- Font Awesome Icons
- Google Fonts (Poppins, Open Sans)

### Backend
- Node.js
- Express.js
- Nodemailer (for email)
- CORS
- Body Parser
- dotenv (for environment variables)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Gmail account (for email notifications)
- Git (optional, for version control)

## ⚙️ Setup Instructions

### 1. Install Dependencies

```bash
cd "TUMAINI CBO PROJECT"
npm install
```

### 2. Configure Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` and add your Gmail credentials:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=info@tumainicboa.org
```

**Important**: To get the Gmail App Password:
1. Go to https://myaccount.google.com
2. Enable 2-Factor Authentication
3. Go to "App passwords" (or https://myaccount.google.com/apppasswords)
4. Select "Mail" and "Windows Computer" (or your device)
5. Copy the 16-character password and paste it in `.env`

### 3. Run the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start at `http://localhost:3000`

## 🗂️ Project Structure

```
TUMAINI CBO PROJECT/
├── index.html              # Main HTML file
├── style.css               # All CSS styling
├── main.js                 # Frontend JavaScript
├── server.js               # Node.js Express server
├── package.json            # Dependencies and scripts
├── .env                    # Environment variables (create from .env.example)
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules
├── README.md               # This file
└── images/                 # Image assets
    ├── children eating together.jfif
    ├── community outreach.jfif
    ├── school support.jfif
    └── ...
```

## 📱 Frontend Features

### Navigation
- Sticky header with smooth scroll effect
- Active section highlighting
- Mobile hamburger menu
- Quick donation button

### Sections
1. **Hero**: Eye-catching introduction with CTAs
2. **About**: Organization mission and values
3. **Programs**: Three main programs with descriptions
4. **Impact**: Statistics with animated counters
5. **Success Stories**: Testimonials with images
6. **Gallery**: Photo gallery with hover effects
7. **Call to Action**: Encouraging visitor engagement
8. **Contact**: Contact form with validation
9. **Footer**: Quick links and social media

### Animations
- Fade-in on scroll
- Slide animations on load
- Glow effects on cards
- Smooth transitions
- Animated counter for statistics

## 🔧 API Endpoints

### POST `/api/contact`
Submit contact form

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+254 700 000000",
  "service": "Volunteer",
  "message": "I would like to volunteer..."
}
```

**Response**:
```json
{
  "success": true,
  "message": "Message sent successfully!"
}
```

### GET `/api/stats`
Get organization statistics

**Response**:
```json
{
  "childrenFed": 300,
  "volunteers": 100,
  "communitiesReached": 35,
  "partners": 15
}
```

### GET `/api/programs`
Get list of programs

**Response**:
```json
{
  "programs": [
    {
      "id": 1,
      "name": "Feeding Program",
      "description": "...",
      "icon": "fa-bowl-food"
    },
    ...
  ]
}
```

## 🎯 Form Validation

### Frontend Validation
- Name: Minimum 2 characters
- Email: Valid email format
- Service: Required selection
- Message: Minimum 10 characters
- Phone: Optional

### Server-Side Validation
- All required fields checked
- Email verification
- Message length validation
- HTML escaping for security

## 📧 Email Features

When someone submits the contact form:

1. **Admin Notification**: Receives full submission details
2. **User Confirmation**: Receives acknowledgment email
3. **Real-time Feedback**: User sees success/error message

## 🚀 Deployment

### Heroku Deployment
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create a new Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
heroku config:set ADMIN_EMAIL=bigrogeorge67@gmail.com

# Deploy
git push heroku main
```

### Other Hosting Options
- Netlify (frontend only)
- Vercel (frontend only)
- DigitalOcean
- AWS EC2
- Google Cloud Platform

## 🔐 Security Considerations

- ✅ HTML escaping in email content
- ✅ Server-side validation
- ✅ CORS configuration
- ✅ Environment variables for sensitive data
- ✅ Input sanitization
- ✅ Error handling without exposing system info

## 📊 Performance Optimizations

- Lazy loading for images
- CSS animations instead of JavaScript
- Intersection Observer for scroll animations
- Minified assets
- Efficient DOM queries
- Event delegation

## 🔄 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Admin dashboard
- [ ] Donation payment integration (Stripe/PayPal)
- [ ] Blog/News section
- [ ] Volunteer management system
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Social media integration
- [ ] Newsletter signup
- [ ] Analytics integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💼 Author

**George Omondi** - Full Stack Developer

- GitHub: [@your-github](https://github.com)
- LinkedIn: [@your-linkedin](https://linkedin.com)
- Email: george@example.com

## 📞 Support

For support, email support@tumainicboa.org or visit www.tumainicboa.org

## 🙏 Acknowledgments

- All volunteers and supporters of Tumaini CBO
- Our local community partners
- Everyone who believes in making a difference

---

**Made with ❤️ for Tumaini CBO**

Last updated: January 2026
