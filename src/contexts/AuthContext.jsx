import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user was previously logged in
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call delay
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Dummy authentication - replace with actual Azure AD implementation
      if (email && password) {
        const dummyUser = {
          id: '123',
          name: 'John Doe',
          email: email,
          role: 'HOD',
          avatar: null
        };
        
        const dummyToken = 'dummy-jwt-token-' + Date.now();
        
        // Store in localStorage
        localStorage.setItem('user', JSON.stringify(dummyUser));
        localStorage.setItem('token', dummyToken);
        
        setUser(dummyUser);
        setToken(dummyToken);
        
        toast.success('Login successful!');
      } else {
        throw new Error('Please enter valid credentials');
      }
    } catch (error) {
      toast.error(error.message || 'Login failed');
      throw error;
    } finally {
      setLoading(false);
    }

    /* 
    // TODO: Uncomment and configure when Azure AD is ready
    import { PublicClientApplication } from '@azure/msal-browser';
    
    const msalConfig = {
      auth: {
        clientId: import.meta.env.VITE_AZURE_CLIENT_ID,
        authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENANT_ID}`,
        redirectUri: import.meta.env.VITE_AZURE_REDIRECT_URI,
      }
    };
    
    const msalInstance = new PublicClientApplication(msalConfig);
    
    try {
      const response = await msalInstance.loginPopup({
        scopes: ['User.Read'],
      });
      
      const azureUser = response.account;
      
      // Call backend to verify and get JWT
      const verifyResponse = await axios.post('/api/auth/verify', {
        azureId: azureUser.homeAccountId,
        name: azureUser.name,
        email: azureUser.username,
      });
      
      const { user: userData, token: jwtToken } = verifyResponse.data;
      
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', jwtToken);
      
      setUser(userData);
      setToken(jwtToken);
      
      toast.success('Login successful!');
    } catch (error) {
      toast.error('Azure AD login failed');
      throw new Error('Azure AD login failed');
    }
    */
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
    toast.info('Logged out successfully');
    
    /* 
    // TODO: Uncomment when Azure AD is ready
    // Redirect to Azure logout
    window.location.href = `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENANT_ID}/oauth2/v2.0/logout`;
    */
  };

  const value = {
    user,
    token,
    login,
    logout,
    loading,
    isAuthenticated: !!user && !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};