import { 
  db, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot 
} from '../lib/firebase';
import { Application } from '../types';
import { NotificationService } from '../lib/notifications';

const APPLICATIONS_COLLECTION = 'applications';
const USERS_COLLECTION = 'users';

/**
 * Submit a partner application (Wholesaler or Marketer)
 */
export async function submitApplication(input: {
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  type: 'wholesaler' | 'marketer';
  formData: Record<string, any>;
}): Promise<Application> {
  const appDocRef = doc(collection(db, APPLICATIONS_COLLECTION));
  const applicationId = appDocRef.id;
  const now = new Date().toISOString();

  const application: Application = {
    applicationId,
    userId: input.userId,
    userName: input.userName,
    userEmail: input.userEmail,
    userPhone: input.userPhone,
    type: input.type,
    formData: input.formData,
    status: 'pending',
    submittedAt: now,
  };

  await setDoc(appDocRef, application);

  // Update user's accountStatus to 'pending' in users/{userId}
  try {
    const userDocRef = doc(db, USERS_COLLECTION, input.userId);
    await updateDoc(userDocRef, {
      accountStatus: 'pending',
      updatedAt: now,
    });
  } catch (e) {
    console.warn('[ApplicationsService] Warning updating user status:', e);
  }

  // Trigger WhatsApp & email notification alerts
  try {
    await NotificationService.dispatchWhatsApp({
      recipientPhone: input.userPhone,
      templateType: input.type === 'wholesaler' ? 'wholesaler_application_received' : 'marketer_application_received',
      data: application,
    });
  } catch (err) {}

  return application;
}

/**
 * Check if a user has an active application
 */
export async function getUserApplication(userId: string): Promise<Application | null> {
  if (!userId || userId === 'guest') return null;
  try {
    const q = query(
      collection(db, APPLICATIONS_COLLECTION),
      where('userId', '==', userId)
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const docs = snap.docs.map((d) => d.data() as Application);
    return docs.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())[0];
  } catch (e: any) {
    console.warn('[ApplicationsService] Info fetching user application:', e.message || e);
    return null;
  }
}

/**
 * Admin: Real-time subscription to all applications
 */
export function subscribeToApplications(callback: (apps: Application[]) => void): () => void {
  try {
    const ref = collection(db, APPLICATIONS_COLLECTION);
    return onSnapshot(ref, (snap) => {
      const apps = snap.docs
        .map((d) => d.data() as Application)
        .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
      callback(apps);
    }, (err) => {
      console.error('[ApplicationsService] Snapshot error:', err);
      callback([]);
    });
  } catch (e) {
    console.error('Error in subscribeToApplications:', e);
    callback([]);
    return () => {};
  }
}

/**
 * Admin: Approve an application
 */
export async function approveApplication(
  applicationId: string, 
  reviewerName: string = 'Admin'
): Promise<void> {
  const appDocRef = doc(db, APPLICATIONS_COLLECTION, applicationId);
  const snap = await getDoc(appDocRef);

  if (!snap.exists()) {
    throw new Error('Application not found');
  }

  const app = snap.data() as Application;
  const now = new Date().toISOString();

  // 1. Update Application status
  await updateDoc(appDocRef, {
    status: 'approved',
    reviewedAt: now,
    reviewedBy: reviewerName,
  });

  // 2. Elevate user role & status in users/{userId}
  const userDocRef = doc(db, USERS_COLLECTION, app.userId);
  await updateDoc(userDocRef, {
    accountType: app.type, // 'wholesaler' or 'marketer'
    accountStatus: 'approved',
    updatedAt: now,
  });

  // 3. Dispatch approval notification
  try {
    await NotificationService.dispatchWhatsApp({
      recipientPhone: app.userPhone,
      templateType: app.type === 'wholesaler' ? 'wholesaler_approved' : 'marketer_approved',
      data: app,
    });
  } catch (e) {}
}

/**
 * Admin: Reject an application with reason
 */
export async function rejectApplication(
  applicationId: string, 
  rejectionReason: string, 
  reviewerName: string = 'Admin'
): Promise<void> {
  const appDocRef = doc(db, APPLICATIONS_COLLECTION, applicationId);
  const snap = await getDoc(appDocRef);

  if (!snap.exists()) {
    throw new Error('Application not found');
  }

  const app = snap.data() as Application;
  const now = new Date().toISOString();

  // 1. Update Application document
  await updateDoc(appDocRef, {
    status: 'rejected',
    rejectionReason: rejectionReason.trim(),
    reviewedAt: now,
    reviewedBy: reviewerName,
  });

  // 2. Update user status in users/{userId}
  try {
    const userDocRef = doc(db, USERS_COLLECTION, app.userId);
    await updateDoc(userDocRef, {
      accountStatus: 'rejected',
      updatedAt: now,
    });
  } catch (e) {}

  // 3. Dispatch rejection notification
  try {
    await NotificationService.dispatchWhatsApp({
      recipientPhone: app.userPhone,
      templateType: app.type === 'wholesaler' ? 'wholesaler_rejected' : 'marketer_rejected',
      data: { ...app, rejectionReason },
    });
  } catch (e) {}
}

export async function updateApplicationStatus(
  applicationId: string, 
  status: 'approved' | 'rejected', 
  rejectionReason?: string
): Promise<void> {
  if (status === 'approved') {
    return approveApplication(applicationId);
  } else {
    return rejectApplication(applicationId, rejectionReason || 'Application declined by management');
  }
}
