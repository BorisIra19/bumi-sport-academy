// src/firebase/services.js
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  addDoc
} from 'firebase/firestore';
import { db } from './config';

// ========== COACHES ==========
export const coachesCollection = collection(db, 'coaches');

export const addCoach = async (coachData) => {
  try {
    const docRef = await addDoc(coachesCollection, {
      ...coachData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'active'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCoaches = async () => {
  try {
    const q = query(coachesCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const coaches = [];
    querySnapshot.forEach((doc) => {
      coaches.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: coaches };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCoach = async (id) => {
  try {
    const docRef = doc(db, 'coaches', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'Coach not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateCoach = async (id, coachData) => {
  try {
    const docRef = doc(db, 'coaches', id);
    await updateDoc(docRef, {
      ...coachData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteCoach = async (id) => {
  try {
    await deleteDoc(doc(db, 'coaches', id));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ========== TEAMS ==========
export const teamsCollection = collection(db, 'teams');

export const addTeam = async (teamData) => {
  try {
    const docRef = await addDoc(teamsCollection, {
      ...teamData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'active'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getTeams = async () => {
  try {
    const q = query(teamsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const teams = [];
    querySnapshot.forEach((doc) => {
      teams.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: teams };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ========== EVENTS ==========
export const eventsCollection = collection(db, 'events');

export const addEvent = async (eventData) => {
  try {
    const docRef = await addDoc(eventsCollection, {
      ...eventData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'upcoming'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getEvents = async () => {
  try {
    const q = query(eventsCollection, orderBy('date', 'asc'));
    const querySnapshot = await getDocs(q);
    const events = [];
    querySnapshot.forEach((doc) => {
      events.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: events };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ========== TRAINING ==========
export const trainingCollection = collection(db, 'training');

export const addTraining = async (trainingData) => {
  try {
    const docRef = await addDoc(trainingCollection, {
      ...trainingData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ========== STATISTICS ==========
export const statsCollection = collection(db, 'statistics');

export const updateStats = async (statsData) => {
  try {
    await setDoc(doc(statsCollection, 'dashboard'), {
      ...statsData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getStats = async () => {
  try {
    const docRef = doc(statsCollection, 'dashboard');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    } else {
      // Return default stats
      return { 
        success: true, 
        data: {
          coaches: 0,
          teams: 0,
          events: 0,
          athletes: 0,
          createdAt: serverTimestamp()
        }
      };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ========== ACTIVITIES ==========
export const activitiesCollection = collection(db, 'activities');

export const addActivity = async (activityData) => {
  try {
    await addDoc(activitiesCollection, {
      ...activityData,
      timestamp: serverTimestamp(),
      userId: activityData.userId || 'system'
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getRecentActivities = async (limit = 10) => {
  try {
    const q = query(activitiesCollection, orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    const activities = [];
    querySnapshot.forEach((doc) => {
      activities.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: activities.slice(0, limit) };
  } catch (error) {
    return { success: false, error: error.message };
  }
};