// Simple session management without JWT

export interface AdminUser {
  id: number;
  username: string;
  role: string;
  email?: string;
}

// Check if user is logged in (client-side only)
export function isLoggedIn(): boolean {
  // Server-side check
  if (typeof window === 'undefined') return false;
  
  try {
    const loggedIn = localStorage.getItem('adminLoggedIn');
    const loginTime = localStorage.getItem('adminLoginTime');
    
    if (!loggedIn || loggedIn !== 'true' || !loginTime) {
      return false;
    }
    
    // Optional: Check if session expired (24 hours)
    const now = Date.now();
    const loginTimeNum = parseInt(loginTime);
    const hoursSinceLogin = (now - loginTimeNum) / (1000 * 60 * 60);
    
    if (hoursSinceLogin > 24) {
      // Session expired
      logout();
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
}

// Get current user
export function getCurrentUser(): AdminUser | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const userStr = localStorage.getItem('adminUser');
    if (!userStr) return null;
    
    return JSON.parse(userStr) as AdminUser;
  } catch {
    return null;
  }
}

// Logout function
export function logout(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminLoginTime');
    
    // Optional: Call logout API
    fetch('/api/admin/logout', { method: 'POST' }).catch(console.error);
    
    // Redirect to home
    window.location.href = '/';
  } catch (error) {
    console.error('Error during logout:', error);
  }
}

// Protected route check (for client components)
export function requireAuth(router: any): boolean {
  if (!isLoggedIn()) {
    router.push('/');
    return false;
  }
  return true;
}
