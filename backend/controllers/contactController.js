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
      // Try to send an email notification in the background
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        // 1. Send notification to admin
        const adminMailOptions = {
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_USER,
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

        // 2. Send auto-reply to user
        const userMailOptions = {
          from: process.env.EMAIL_USER,
          to: email, // Send to the user's email
          subject: `Thank you for contacting us, ${name}!`,
          html: `
            <h2>Thank You for Reaching Out!</h2>
            <p>Hi ${name},</p>
            <p>We have received your message and will get back to you shortly.</p>
            <hr />
            <p><strong>Your Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        };

        // Send emails without awaiting them so the API responds faster
        transporter.sendMail(adminMailOptions)
          .then(() => console.log('Admin email notification sent successfully'))
          .catch(err => console.error('Failed to send admin email:', err));

        transporter.sendMail(userMailOptions)
          .then(() => console.log('User auto-reply email sent successfully'))
          .catch(err => console.error('Failed to send user email:', err));
      } else {
        console.log('Email credentials not found in .env, skipping email notification.');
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
