import express from 'express';
import { PortfolioService } from '../services/index.js';

const router = express.Router();

// Get portfolio data by section
router.get('/:section', async (req, res, next) => {
  try {
    const { section } = req.params;
    const data = await PortfolioService.getPortfolioData(section);
    
    res.json({
      success: true,
      data: data || {}
    });
  } catch (error) {
    next(error);
  }
});

// Update portfolio data by section
router.put('/:section', async (req, res, next) => {
  try {
    const { section } = req.params;
    const data = req.body;
    
    await PortfolioService.updatePortfolioData(section, data);
    res.json({
      success: true,
      message: `${section} data updated successfully`
    });
  } catch (error) {
    next(error);
  }
});

// Get skills
router.get('/skills/all', async (req, res, next) => {
  try {
    const skills = await PortfolioService.getSkills();
    res.json({
      success: true,
      data: skills
    });
  } catch (error) {
    next(error);
  }
});

// Update skills
router.put('/skills/update', async (req, res, next) => {
  try {
    const skillsData = req.body;
    await PortfolioService.updateSkills(skillsData);
    res.json({
      success: true,
      message: 'Skills updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Get experience
router.get('/experience/all', async (req, res, next) => {
  try {
    const experience = await PortfolioService.getExperience();
    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    next(error);
  }
});

// Create experience
router.post('/experience/create', async (req, res, next) => {
  try {
    const experienceData = req.body;
    const result = await PortfolioService.createExperience(experienceData);
    res.json({
      success: true,
      data: result,
      message: 'Experience created successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Update experience
router.put('/experience/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const experienceData = req.body;
    
    await PortfolioService.updateExperience(id, experienceData);
    res.json({
      success: true,
      message: 'Experience updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Delete experience
router.delete('/experience/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await PortfolioService.deleteExperience(id);
    res.json({
      success: true,
      message: 'Experience deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

export default router;
