
import { LearnedRoute, UserReport } from "../types";
import { firestore } from "./firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where, onSnapshot } from "firebase/firestore";

// ===== REPORTS OPERATIONS =====

export const addReport = async (report: Omit<UserReport, 'id' | 'timestamp'>) => {
  try {
    console.log("🟢 [USER] BEFORE addDoc - Report data:", report);
    
    const docRef = await addDoc(collection(firestore, "reports"), {
      ...report,
      timestamp: new Date(),
      createdAt: new Date()
    });
    
    console.log("✅ [USER] AFTER addDoc - SUCCESS! Doc ID:", docRef.id);
    return { ...report, id: docRef.id, timestamp: Date.now() };
  } catch (error) {
    console.error("❌ [USER] Error adding report:", error);
    throw error;
  }
};

export const getAllReports = async (): Promise<UserReport[]> => {
  try {
    const querySnapshot = await getDocs(collection(firestore, "reports"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as UserReport));
  } catch (error) {
    console.error("❌ Error getting reports:", error);
    return [];
  }
};

export const subscribeToReports = (callback: (reports: UserReport[]) => void) => {
  const unsubscribe = onSnapshot(collection(firestore, "reports"), (snapshot) => {
    const reports = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as UserReport));
    console.log("🔵 [ADMIN] Real-time fetch - Total reports:", reports.length, reports);
    callback(reports);
  });
  return unsubscribe;
};

export const updateReportStatus = async (reportId: string, status: 'pending' | 'approved' | 'rejected') => {
  try {
    const reportRef = doc(firestore, "reports", reportId);
    await updateDoc(reportRef, { status, updatedAt: new Date() });
  } catch (error) {
    console.error("❌ Error updating report:", error);
    throw error;
  }
};

export const deleteReport = async (reportId: string) => {
  try {
    await deleteDoc(doc(firestore, "reports", reportId));
  } catch (error) {
    console.error("❌ Error deleting report:", error);
    throw error;
  }
};

// ===== LEARNED ROUTES (OLD - KEEPING FOR COMPATIBILITY) =====

export const saveLearnedRoutes = async (routes: LearnedRoute[]) => {
  localStorage.setItem(`smart_traffic_routes`, JSON.stringify(routes));
  return true;
};

export const getLearnedRoutes = async (): Promise<LearnedRoute[]> => {
  const data = localStorage.getItem(`smart_traffic_routes`);
  return data ? JSON.parse(data) : [];
};

export const saveCommuteHistory = async (history: string[]) => {
  localStorage.setItem(`smart_traffic_history`, JSON.stringify(history));
  return true;
};

export const getCommuteHistory = async (): Promise<string[]> => {
  const data = localStorage.getItem(`smart_traffic_history`);
  return data ? JSON.parse(data) : ['Home -> Office', 'Office -> Home'];
};
