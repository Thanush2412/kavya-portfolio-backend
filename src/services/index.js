import { ContactModel, PortfolioModel, SkillsModel, ExperienceModel } from '../models/index.js';
import { sendEmailViaBrevo } from './emailService.js';

// Contact service
export class ContactService {
  static async submitContactForm(contactData) {
    try {
      // Validate required fields
      const { name, email, message } = contactData;
      if (!name || !email || !message) {
        throw new Error('All fields are required');
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Invalid email format');
      }

      // Save to Firebase (optional - continue even if it fails)
      try {
        const savedContact = await ContactModel.create({
          name,
          email,
          message,
          ip: contactData.ip || 'unknown',
          userAgent: contactData.userAgent || 'unknown'
        });
        console.log('✅ Contact saved to Firebase:', savedContact.id);
      } catch (firebaseError) {
        console.warn('⚠️ Firebase save failed, continuing without Firebase:', firebaseError.message);
        // Continue to send emails even if Firebase fails
      }

      // Send emails (this is the important part)
      await this.sendContactEmails(contactData);

      return {
        success: true,
        message: 'Contact form submitted successfully',
      };
    } catch (error) {
      throw new Error(`Contact service error: ${error.message}`);
    }
  }

  static async sendContactEmails(contactData) {
    const { name, email, message } = contactData;
    
    console.log('📧 Preparing to send emails...');
    console.log('📧 Name:', name);
    console.log('📧 Email:', email);
    console.log('📧 Message:', message);

    // Email to portfolio owner (kavyasportfolio@gmail.com receives this)
    const ownerEmailData = {
      sender: {
        name: 'Portfolio Contact System',
        email: 'kavyasportfolio@gmail.com' // Verified sender email
      },
      to: [
        {
          email: 'kavyasportfolio@gmail.com', // Recipient email
          name: 'Kavya\'s Portfolio'
        }
      ],
      replyTo: {
        email: email, // Reply goes to the person who submitted the form
        name: name
      },
      subject: `New Contact Form Message from ${name}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #ff6b35;">New Message from Your Portfolio</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p style="border: 1px solid #eee; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">${message.replace(/\n/g, '<br>')}</p>
          <p>This message was sent from your portfolio contact form.</p>
          <p>Reply directly to this email to respond to ${name}.</p>
        </div>
      `,
      textContent: `New Message from Your Portfolio\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n\nThis message was sent from your portfolio contact form. Reply directly to this email to respond to ${name}.`
    };

    // Send confirmation email to user (person who submitted the form)
    const confirmationEmailData = {
      sender: {
        name: 'Kavya\'s Portfolio',
        email: 'kavyasportfolio@gmail.com' // Verified sender
      },
      to: [
        {
          email: email,
          name: name
        }
      ],
      subject: `Confirmation: Your message to ${process.env.FROM_NAME || 'Kavya\'s Portfolio'} has been received`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #ff6b35;">Hello ${name},</h2>
          <p>Thank you for reaching out to ${process.env.FROM_NAME || 'Kavya\'s Portfolio'}!</p>
          <p>This is an automatic confirmation that your message has been received and I will get back to you as soon as possible.</p>
          <p><strong>Your Message:</strong></p>
          <p style="border: 1px solid #eee; padding: 15px; border-radius: 8px; background-color: #f9f9f9;">${message}</p>
          <p>In the meantime, feel free to explore more of my work at <a href="${process.env.CORS_ORIGIN || 'http://localhost:3000'}" style="color: #ff6b35; text-decoration: none;">${process.env.CORS_ORIGIN || 'http://localhost:3000'}</a>.</p>
          <p>Best regards,</p>
          <p>${process.env.FROM_NAME || 'Kavya\'s Portfolio'}</p>
        </div>
      `,
      textContent: `Hello ${name},\n\nThank you for reaching out to ${process.env.FROM_NAME || 'Kavya\'s Portfolio'}!\n\nThis is an automatic confirmation that your message has been received and I will get back to you as soon as possible.\n\nYour Message:\n${message}\n\nIn the meantime, feel free to explore more of my work at ${process.env.CORS_ORIGIN || 'http://localhost:3000'}.\n\nBest regards,\n${process.env.FROM_NAME || 'Kavya\'s Portfolio'}`
    };

    // Send both emails
    console.log('📧 Sending owner email...');
    await sendEmailViaBrevo(ownerEmailData);
    console.log('✅ Owner email sent successfully');
    
    console.log('📧 Sending confirmation email...');
    await sendEmailViaBrevo(confirmationEmailData);
    console.log('✅ Confirmation email sent successfully');
  }

  static async getAllContacts() {
    try {
      return await ContactModel.getAll();
    } catch (error) {
      throw new Error(`Failed to get contacts: ${error.message}`);
    }
  }

  static async updateContactStatus(id, status) {
    try {
      return await ContactModel.updateStatus(id, status);
    } catch (error) {
      throw new Error(`Failed to update contact status: ${error.message}`);
    }
  }
}

// Portfolio service
export class PortfolioService {
  static async getPortfolioData(section) {
    try {
      return await PortfolioModel.get(section);
    } catch (error) {
      throw new Error(`Failed to get portfolio data: ${error.message}`);
    }
  }

  static async updatePortfolioData(section, data) {
    try {
      return await PortfolioModel.update(section, data);
    } catch (error) {
      throw new Error(`Failed to update portfolio data: ${error.message}`);
    }
  }

  static async getSkills() {
    try {
      return await SkillsModel.getAll();
    } catch (error) {
      throw new Error(`Failed to get skills: ${error.message}`);
    }
  }

  static async updateSkills(skillsData) {
    try {
      return await SkillsModel.update(skillsData);
    } catch (error) {
      throw new Error(`Failed to update skills: ${error.message}`);
    }
  }

  static async getExperience() {
    try {
      return await ExperienceModel.getAll();
    } catch (error) {
      throw new Error(`Failed to get experience: ${error.message}`);
    }
  }

  static async createExperience(experienceData) {
    try {
      return await ExperienceModel.create(experienceData);
    } catch (error) {
      throw new Error(`Failed to create experience: ${error.message}`);
    }
  }

  static async updateExperience(id, experienceData) {
    try {
      return await ExperienceModel.update(id, experienceData);
    } catch (error) {
      throw new Error(`Failed to update experience: ${error.message}`);
    }
  }

  static async deleteExperience(id) {
    try {
      return await ExperienceModel.delete(id);
    } catch (error) {
      throw new Error(`Failed to delete experience: ${error.message}`);
    }
  }
}
