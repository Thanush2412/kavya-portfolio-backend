import express from 'express';
import { ContactService, PortfolioService } from '../services/index.js';

const router = express.Router();

// Admin dashboard data
router.get('/dashboard', async (req, res, next) => {
  try {
    const [contacts, skills, experience] = await Promise.all([
      ContactService.getAllContacts(),
      PortfolioService.getSkills(),
      PortfolioService.getExperience()
    ]);

    res.json({
      success: true,
      data: {
        contacts: contacts.slice(0, 10), // Latest 10 contacts
        totalContacts: contacts.length,
        skills: skills.length,
        experience: experience.length
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get all contacts with pagination
router.get('/contacts', async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const contacts = await ContactService.getAllContacts();
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedContacts = contacts.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: paginatedContacts,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(contacts.length / limit),
        totalItems: contacts.length,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Update contact status
router.put('/contacts/:id/status', async (req, res, next) => {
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

// Bulk operations
router.post('/contacts/bulk-status', async (req, res, next) => {
  try {
    const { contactIds, status } = req.body;
    
    await Promise.all(
      contactIds.map(id => ContactService.updateContactStatus(id, status))
    );
    
    res.json({
      success: true,
      message: `Updated ${contactIds.length} contacts status to ${status}`
    });
  } catch (error) {
    next(error);
  }
});

export default router;
