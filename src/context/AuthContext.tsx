import React, { createContext, useContext, useState, useEffect } from 'react';

export interface MemberUser {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  address: string;
  locality?: string;
  city: string;
  state: string;
  pincode: string;
  membershipTier: 'VIP Founder Tier' | 'Private Collector' | 'Atelier Member';
  invitationCode: string;
  memberSince: string;
  serialNumber: string;
}

export const DEMO_VIP_USER: MemberUser = {
  id: 'usr-vip-0042',
  fullName: 'Devraj S. Rathore',
  email: 'devraj.rathore@heritage-office.com',
  mobile: '+91 98290 73910',
  address: 'The Rathore Villa, 12 Jacob Road',
  locality: 'Civil Lines Enclave',
  city: 'Jaipur',
  state: 'Rajasthan',
  pincode: '302001',
  membershipTier: 'VIP Founder Tier',
  invitationCode: 'AURELIA2026',
  memberSince: 'October 2026',
  serialNumber: 'AU-FOUNDER-0012'
};

interface AuthContextType {
  user: MemberUser | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  demoLogin: () => void;
  signup: (userData: {
    fullName: string;
    email: string;
    mobile: string;
    address: string;
    city: string;
    state?: string;
    pincode?: string;
    invitationCode?: string;
    password?: string;
  }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<MemberUser>) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'maison_aurelia_member_session';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<MemberUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3800);
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = async (email: string, _password?: string): Promise<boolean> => {
    // If logging in with demo email or any registered email
    const trimmed = email.trim().toLowerCase();
    let member: MemberUser;

    if (trimmed === DEMO_VIP_USER.email.toLowerCase() || trimmed === 'admin@aurelia.com') {
      member = DEMO_VIP_USER;
    } else {
      member = {
        id: `usr-${Math.random().toString(36).substring(2, 9)}`,
        fullName: email.split('@')[0].replace(/[\._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        email: email.trim(),
        mobile: '+91 98290 73910',
        address: 'Civil Lines Enclave',
        city: 'Jaipur',
        state: 'Rajasthan',
        pincode: '302001',
        membershipTier: 'Private Collector',
        invitationCode: 'AURELIA2026',
        memberSince: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        serialNumber: `AU-COLLECTOR-${Math.floor(1000 + Math.random() * 9000)}`
      };
    }

    setUser(member);
    showToast(`Welcome back, ${member.fullName.split(' ')[0]} • ${member.membershipTier}`);
    return true;
  };

  const demoLogin = () => {
    setUser(DEMO_VIP_USER);
    showToast(`VIP Founder Session Active: Welcome, Devraj S. Rathore`);
  };

  const signup = async (data: {
    fullName: string;
    email: string;
    mobile: string;
    address: string;
    city: string;
    state?: string;
    pincode?: string;
    invitationCode?: string;
    password?: string;
  }): Promise<boolean> => {
    const isVip = (data.invitationCode || '').toUpperCase().trim() === 'AURELIA2026';

    const newMember: MemberUser = {
      id: `usr-${Date.now()}`,
      fullName: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      mobile: data.mobile.trim(),
      address: data.address.trim(),
      city: data.city.trim() || 'Jaipur',
      state: data.state?.trim() || 'Rajasthan',
      pincode: data.pincode?.trim() || '302001',
      membershipTier: isVip ? 'VIP Founder Tier' : 'Private Collector',
      invitationCode: data.invitationCode?.trim() || 'STANDARD',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      serialNumber: isVip
        ? `AU-FOUNDER-${Math.floor(10 + Math.random() * 90)}`
        : `AU-COLLECTOR-${Math.floor(100 + Math.random() * 900)}`
    };

    setUser(newMember);
    showToast(`Welcome to Maison Aurelia Private Vault • ${newMember.membershipTier}`);
    return true;
  };

  const logout = () => {
    setUser(null);
    showToast('Member session safely ended');
  };

  const updateProfile = (data: Partial<MemberUser>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null));
    showToast('Member credentials and address updated');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        demoLogin,
        signup,
        logout,
        updateProfile,
        toastMessage,
        showToast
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
