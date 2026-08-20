import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  auth, 
  db, 
  googleProvider,
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  signOut, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail,
  updateProfile,
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  onSnapshot 
} from '../lib/firebase';
import { User } from 'firebase/auth';
import { AppUser, AccountType, AccountStatus } from '../types';
import { getStoredUTM } from '../lib/utm';

interface AuthContextType {
  user: User | null;
  profile: AppUser | null;
  loading: boolean;
  isAdmin: boolean;
  isWholesaler: boolean;
  isMarketer: boolean;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  registerWithEmail: (
    email: string, 
    pass: string, 
    fullName: string, 
    phone: string, 
    city: string, 
    address: string,
    accountType?: AccountType
  ) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (updates: Partial<AppUser>) => Promise<void>;
  setAdminRole: (uid: string, isAdmin: boolean) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAILS = [
  'one1clickstore3@gmail.com',
  'admin@cussfusion.com',
  'admin@gmail.com',
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync Firebase Auth & Firestore Profile
  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = auth.onAuthStateChanged(async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        
        // Listen to live user profile changes in Firestore
        unsubscribeProfile = onSnapshot(userDocRef, async (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data() as AppUser;
            setProfile(data);
          } else {
            // First time login - auto-create profile document in users/{uid}
            const now = new Date().toISOString();
            const email = firebaseUser.email || '';
            const isAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
            
            const utmData = getStoredUTM();

            const newProfile: AppUser = {
              uid: firebaseUser.uid,
              fullName: firebaseUser.displayName || 'Valued Customer',
              email: email,
              phone: firebaseUser.phoneNumber || '',
              accountType: isAdmin ? 'admin' : 'customer',
              accountStatus: 'active',
              city: 'Peshawar',
              address: 'Hayatabad, Peshawar',
              createdAt: now,
              updatedAt: now,
              lastLoginAt: now,
              totalOrders: 0,
              totalSpent: 0,
              referralCode: utmData.referralCode || '',
            };

            await setDoc(userDocRef, newProfile);
            setProfile(newProfile);
          }
          setLoading(false);
        }, (err) => {
          console.error('[AuthContext] Firestore Profile snapshot error:', err);
          setLoading(false);
        });

      } else {
        if (unsubscribeProfile) unsubscribeProfile();
        setProfile(null);
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  const loginWithEmail = async (email: string, pass: string) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), pass);
    const userDocRef = doc(db, 'users', cred.user.uid);
    try {
      await updateDoc(userDocRef, {
        lastLoginAt: new Date().toISOString(),
      });
    } catch (e) {}
  };

  const registerWithEmail = async (
    email: string, 
    pass: string, 
    fullName: string, 
    phone: string, 
    city: string, 
    address: string,
    accountType: AccountType = 'customer'
  ) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), pass);
    await updateProfile(cred.user, { displayName: fullName.trim() });

    const now = new Date().toISOString();
    const isAdmin = ADMIN_EMAILS.includes(email.trim().toLowerCase());
    const utmData = getStoredUTM();

    const newProfile: AppUser = {
      uid: cred.user.uid,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      accountType: isAdmin ? 'admin' : accountType,
      accountStatus: accountType === 'customer' || isAdmin ? 'active' : 'pending',
      city: city.trim() || 'Peshawar',
      address: address.trim() || 'Peshawar',
      createdAt: now,
      updatedAt: now,
      lastLoginAt: now,
      totalOrders: 0,
      totalSpent: 0,
      referralCode: utmData.referralCode || '',
    };

    const userDocRef = doc(db, 'users', cred.user.uid);
    await setDoc(userDocRef, newProfile);
    setProfile(newProfile);
  };

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (popupError: any) {
      if (popupError.code === 'auth/popup-blocked' || popupError.code === 'auth/cancelled-popup-request') {
        await signInWithRedirect(auth, googleProvider);
      } else {
        throw popupError;
      }
    }
  };

  const logout = async () => {
    await signOut(auth);
    setProfile(null);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const updateUserProfile = async (updates: Partial<AppUser>) => {
    if (!user) throw new Error('Not authenticated');
    const userDocRef = doc(db, 'users', user.uid);
    const payload = {
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    await updateDoc(userDocRef, payload);
    setProfile((prev) => prev ? { ...prev, ...payload } : null);
  };

  const setAdminRole = async (uid: string, makeAdmin: boolean) => {
    const userDocRef = doc(db, 'users', uid);
    await updateDoc(userDocRef, {
      accountType: makeAdmin ? 'admin' : 'customer',
      accountStatus: 'active',
      updatedAt: new Date().toISOString(),
    });
  };

  const isAdmin = profile?.accountType === 'admin';
  const isWholesaler = profile?.accountType === 'wholesaler' && profile?.accountStatus === 'approved';
  const isMarketer = profile?.accountType === 'marketer' && profile?.accountStatus === 'approved';

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isAdmin,
        isWholesaler,
        isMarketer,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        logout,
        resetPassword,
        updateUserProfile,
        setAdminRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
