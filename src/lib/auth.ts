import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export type User = {
  name: string;
};

const AUTH_COOKIE_NAME = 'coffee_auth_session';

// This is a simplified session management for demonstration.
// In a production app, use a robust library like next-auth or iron-session.

export async function login(user: string, pass: string): Promise<{ success: boolean; message: string }> {
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASS || 'kopi123';

  if (user === adminUser && pass === adminPass) {
    cookies().set(AUTH_COOKIE_NAME, JSON.stringify({ name: adminUser }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });
    return { success: true, message: 'Login successful' };
  }
  return { success: false, message: 'Invalid username or password' };
}

export async function logout() {
  cookies().delete(AUTH_COOKIE_NAME);
  redirect('/admin');
}

export async function getSession(): Promise<User | null> {
  const sessionCookie = cookies().get(AUTH_COOKIE_NAME);
  if (sessionCookie) {
    try {
      return JSON.parse(sessionCookie.value);
    } catch {
      return null;
    }
  }
  return null;
}

export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session !== null;
}

export async function protectPage(): Promise<User> {
    const user = await getSession();
    if (!user) {
        redirect('/admin');
    }
    return user;
}
