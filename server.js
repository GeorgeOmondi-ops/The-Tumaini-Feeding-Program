// ===========================
// TUMAINI CBO SERVER
// ===========================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===========================
// MIDDLEWARE
// ===========================

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '.')));

// ===========================
// EMAIL CONFIGURATION
// ===========================

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'your-email@gmail.com',
        pass: process.env.EMAIL_PASSWORD || 'your-app-password'
    }
});

// ===========================
// ROUTES
// ===========================

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Contact form submission endpoint
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, service, message } = req.body;

        // Validation
        if (!name || !email || !service || !message) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        if (message.length < 10) {
            return res.status(400).json({
                success: false,
                message: 'Message must be at least 10 characters'
            });
        }

        // Prepare email content
        const emailContent = `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
            <p><strong>Service Interested In:</strong> ${escapeHtml(service)}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        `;

        // Send email to admin
        const adminMailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL || 'bigrogeorge67@gmail.com',
            subject: `New ${service} Inquiry from ${name}`,
            html: emailContent
        };

        // Send confirmation email to user
        const userMailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'We received your message - Tumaini CBO',
            html: `
                <h2>Thank you for reaching out!</h2>
                <p>Dear ${escapeHtml(name)},</p>
                <p>We have received your message and will get back to you soon.</p>
                <hr>
                <p><strong>Your inquiry:</strong> ${escapeHtml(service)}</p>
                <p><strong>Message:</strong> ${escapeHtml(message).replace(/\n/g, '<br>')}</p>
                <hr>
                <p>Best regards,<br>The Tumaini CBO Team</p>
            `
        };

        // Send emails
        await transporter.sendMail(adminMailOptions);
        await transporter.sendMail(userMailOptions);

        // Save to database or log (optional)
        logContactSubmission({ name, email, phone, service, message });

        res.json({
            success: true,
            message: 'Message sent successfully!'
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});

// ===========================
// API ENDPOINTS
// ===========================

// Get statistics
app.get('/api/stats', (req, res) => {
    res.json({
        childrenFed: 300,
        volunteers: 100,
        communitiesReached: 35,
        partners: 15
    });
});

// Get programs
app.get('/api/programs', (req, res) => {
    res.json({
        programs: [
            {
                id: 1,
                name: 'Feeding Program',
                description: 'Providing nutritious meals to vulnerable children every day and helping families stay healthy.',
                icon: 'fa-bowl-food'
            },
            {
                id: 2,
                name: 'School Support',
                description: 'Supporting education through meals, school supplies, and encouraging regular attendance.',
                icon: 'fa-graduation-cap'
            },
            {
                id: 3,
                name: 'Community Outreach',
                description: 'Helping families build stronger and healthier communities through care and local partnerships.',
                icon: 'fa-hand-holding-heart'
            }
        ]
    });
});

// ===========================
// HELPER FUNCTIONS
// ===========================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function logContactSubmission(data) {
    // Log to console (in production, save to database)
    console.log('New contact submission:', {
        timestamp: new Date().toISOString(),
        ...data
    });
}

// ===========================
// ERROR HANDLING
// ===========================

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// ===========================
// START SERVER
// ===========================

app.listen(PORT, () => {
    console.log(`
    ===========================
    Tumaini CBO Server Running
    ===========================
    Server is running on http://localhost:${PORT}
    Environment: ${process.env.NODE_ENV || 'development'}
    ===========================
    `);
});

module.exports = app;
