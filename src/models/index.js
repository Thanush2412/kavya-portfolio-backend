import { db } from '../config/firebase.js';

// Collection names
const COLLECTIONS = {
  CONTACTS: 'contacts',
  PORTFOLIO_DATA: 'portfolioData',
  SKILLS: 'skills',
  EXPERIENCE: 'experience',
  ABOUT: 'about',
  HERO: 'hero'
};

// Contact model
export class ContactModel {
  static async create(contactData) {
    try {
      const docRef = await db.collection(COLLECTIONS.CONTACTS).add({
        ...contactData,
        createdAt: new Date(),
        status: 'new'
      });
      return { id: docRef.id, ...contactData };
    } catch (error) {
      throw new Error(`Failed to create contact: ${error.message}`);
    }
  }

  static async getAll(limitCount = 50) {
    try {
      const querySnapshot = await db.collection(COLLECTIONS.CONTACTS)
        .orderBy('createdAt', 'desc')
        .limit(limitCount)
        .get();
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw new Error(`Failed to get contacts: ${error.message}`);
    }
  }

  static async getById(id) {
    try {
      const docSnap = await db.collection(COLLECTIONS.CONTACTS).doc(id).get();
      if (docSnap.exists) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      throw new Error(`Failed to get contact: ${error.message}`);
    }
  }

  static async updateStatus(id, status) {
    try {
      await db.collection(COLLECTIONS.CONTACTS).doc(id).update({ 
        status, 
        updatedAt: new Date() 
      });
      return true;
    } catch (error) {
      throw new Error(`Failed to update contact status: ${error.message}`);
    }
  }
}

// Portfolio data model
export class PortfolioModel {
  static async get(section) {
    try {
      const docSnap = await db.collection(COLLECTIONS.PORTFOLIO_DATA).doc(section).get();
      if (docSnap.exists) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      throw new Error(`Failed to get ${section} data: ${error.message}`);
    }
  }

  static async update(section, data) {
    try {
      await db.collection(COLLECTIONS.PORTFOLIO_DATA).doc(section).set({
        ...data,
        updatedAt: new Date()
      }, { merge: true });
      return true;
    } catch (error) {
      throw new Error(`Failed to update ${section} data: ${error.message}`);
    }
  }

  static async create(section, data) {
    try {
      const docRef = await db.collection(COLLECTIONS.PORTFOLIO_DATA).add({
        section,
        ...data,
        createdAt: new Date()
      });
      return { id: docRef.id, section, ...data };
    } catch (error) {
      throw new Error(`Failed to create ${section} data: ${error.message}`);
    }
  }
}

// Skills model
export class SkillsModel {
  static async getAll() {
    try {
      const querySnapshot = await db.collection(COLLECTIONS.SKILLS).get();
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw new Error(`Failed to get skills: ${error.message}`);
    }
  }

  static async update(skillsData) {
    try {
      await db.collection(COLLECTIONS.SKILLS).doc('main').set({
        skills: skillsData,
        updatedAt: new Date()
      }, { merge: true });
      return true;
    } catch (error) {
      throw new Error(`Failed to update skills: ${error.message}`);
    }
  }
}

// Experience model
export class ExperienceModel {
  static async getAll() {
    try {
      const querySnapshot = await db.collection(COLLECTIONS.EXPERIENCE)
        .orderBy('startDate', 'desc')
        .get();
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      throw new Error(`Failed to get experience: ${error.message}`);
    }
  }

  static async create(experienceData) {
    try {
      const docRef = await db.collection(COLLECTIONS.EXPERIENCE).add({
        ...experienceData,
        createdAt: new Date()
      });
      return { id: docRef.id, ...experienceData };
    } catch (error) {
      throw new Error(`Failed to create experience: ${error.message}`);
    }
  }

  static async update(id, experienceData) {
    try {
      await db.collection(COLLECTIONS.EXPERIENCE).doc(id).update({
        ...experienceData,
        updatedAt: new Date()
      });
      return true;
    } catch (error) {
      throw new Error(`Failed to update experience: ${error.message}`);
    }
  }

  static async delete(id) {
    try {
      await db.collection(COLLECTIONS.EXPERIENCE).doc(id).delete();
      return true;
    } catch (error) {
      throw new Error(`Failed to delete experience: ${error.message}`);
    }
  }
}