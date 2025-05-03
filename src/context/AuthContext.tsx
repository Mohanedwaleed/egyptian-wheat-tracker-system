
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

// Define the user roles
export type UserRole = 'admin' | 'follow-up' | 'transportation' | 'distribution' | 'production' | 'silo' | 'bakery' | 'milling';

// Define the facility types
export type FacilityType = 'main-company' | 'silo-company' | 'bakery-company' | 'milling-company';

// Define the department types for the main company
export type DepartmentType = 'follow-up' | 'transportation' | 'distribution' | 'production';

// User interface
export interface User {
  id: string;
  username: string;
  role: UserRole;
  facilityType: FacilityType;
  department?: DepartmentType;
  permissions: string[];
  name: string;
}

// Auth context interface
interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, facility: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  hasPermission: (permission: string) => boolean;
}

// Sample users for demonstration
const sampleUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    role: 'admin',
    facilityType: 'main-company',
    permissions: ['read', 'write', 'approve', 'admin'],
    name: 'Administrator'
  },
  {
    id: '2',
    username: 'follow',
    role: 'follow-up',
    facilityType: 'main-company',
    department: 'follow-up',
    permissions: ['read', 'write', 'approve'],
    name: 'Follow-Up Manager'
  },
  {
    id: '3',
    username: 'transport',
    role: 'transportation',
    facilityType: 'main-company',
    department: 'transportation',
    permissions: ['read', 'write', 'approve'],
    name: 'Transport Director'
  },
  {
    id: '4',
    username: 'distribute',
    role: 'distribution',
    facilityType: 'main-company',
    department: 'distribution',
    permissions: ['read', 'write', 'approve'],
    name: 'Distribution Manager'
  },
  {
    id: '5',
    username: 'produce',
    role: 'production',
    facilityType: 'main-company',
    department: 'production',
    permissions: ['read', 'write', 'approve'],
    name: 'Production Lead'
  },
  {
    id: '6',
    username: 'silo',
    role: 'silo',
    facilityType: 'silo-company',
    permissions: ['read', 'write'],
    name: 'Silo Manager'
  },
  {
    id: '7',
    username: 'bakery',
    role: 'bakery',
    facilityType: 'bakery-company',
    permissions: ['read', 'write'],
    name: 'Bakery Supervisor'
  },
  {
    id: '8',
    username: 'mill',
    role: 'milling',
    facilityType: 'milling-company',
    permissions: ['read', 'write'],
    name: 'Mill Director'
  }
];

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Mock login function
  const login = async (username: string, password: string, facility: string): Promise<boolean> => {
    // For demo purposes, password is always the same as username
    if (password !== username) {
      toast({
        title: "Authentication Failed",
        description: "Invalid username or password.",
        variant: "destructive",
      });
      return false;
    }
    
    const foundUser = sampleUsers.find(u => u.username === username);
    
    if (!foundUser) {
      toast({
        title: "Authentication Failed",
        description: "User not found.",
        variant: "destructive",
      });
      return false;
    }
    
    // Check if selected facility matches user's role
    const facilityMatches = 
      (foundUser.facilityType === 'main-company' && ['follow-up', 'transportation', 'distribution', 'production'].includes(facility)) ||
      (foundUser.facilityType === 'silo-company' && facility === 'silo') ||
      (foundUser.facilityType === 'bakery-company' && facility === 'bakery') ||
      (foundUser.facilityType === 'milling-company' && facility === 'milling');
    
    if (!facilityMatches) {
      toast({
        title: "Facility Mismatch",
        description: "You do not have access to the selected facility.",
        variant: "destructive",
      });
      return false;
    }
    
    // Login successful
    setUser(foundUser);
    toast({
      title: "Login Successful",
      description: `Welcome back, ${foundUser.name}!`,
    });
    
    // Navigate to dashboard
    navigate('/dashboard');
    return true;
  };
  
  // Logout function
  const logout = () => {
    setUser(null);
    navigate('/');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };
  
  // Check if user is authenticated
  const isAuthenticated = user !== null;
  
  // Check if user is admin
  const isAdmin = user?.role === 'admin';
  
  // Check if user has a specific permission
  const hasPermission = (permission: string) => {
    return user?.permissions.includes(permission) || false;
  };
  
  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    isAdmin,
    hasPermission
  };
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
