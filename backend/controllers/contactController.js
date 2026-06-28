import Contact from '../models/Contact.js';
import nodemailer from 'nodemailer';

// @desc    Submit a contact form
// @route   POST /api/contact
// @access  Public
export const submitContact = async (req, res) => {
  const { name, email, phone, message } = req.body;

  try {
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    if (contact) {
      // Try to send an email notification
      try {
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
          const transporter = nodemailer.createTransport({
            service: 'gmail', // Use your email provider here, 'gmail' is common
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS,
            },
          });

          const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to yourself
            subject: `New Contact Request from ${name}`,
            html: `
              <h2>New Contact Request</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Message:</strong></p>
              <p>${message.replace(/\n/g, '<br>')}</p>
            `,
          };

          await transporter.sendMail(mailOptions);
          console.log('Email notification sent successfully');
        } else {
          console.log('Email credentials not found in .env, skipping email notification.');
        }
      } catch (emailError) {
        console.error('Failed to send email notification:', emailError);
        // We don't fail the request if email fails, since we already saved it to DB
      }

      res.status(201).json({
        message: 'Message sent successfully!',
        _id: contact._id,
      });
    } else {
      res.status(400).json({ message: 'Invalid contact data' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
