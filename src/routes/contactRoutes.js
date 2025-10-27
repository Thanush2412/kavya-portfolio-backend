import express from 'express';
import { ContactService } from '../services/index.js';

const router = express.Router();

// Submit contact form
router.post('/', async (req, res, next) => {
  try {
    console.log('📧 Contact form submission received');
    console.log('📧 Request body:', req.body);
    
    const contactData = {
      ...req.body,
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')
    };

    console.log('📧 Contact data:', contactData);
    
    const result = await ContactService.submitContactForm(contactData);
    
    console.log('✅ Contact form submitted successfully');
    console.log('✅ Result:', result);
    
    res.json(result);
  } catch (error) {
    console.error('❌ Contact form error:', error);
    next(error);
  }
});

// Get all contacts (admin only)
router.get('/', async (req, res, next) => {
  try {
    const contacts = await ContactService.getAllContacts();
    res.json({
      success: true,
      data: contacts
    });
  } catch (error) {
    next(error);
  }
});

// Update contact status (admin only)
router.put('/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    await ContactService.updateContactStatus(id, status);
    res.json({
      success: true,
      message: 'Contact status updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
