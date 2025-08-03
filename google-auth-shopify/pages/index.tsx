import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../utils/supabase';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const loginWithGoogle = async () => {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
      });

      if (error) {
        console.error('Error logging in:', error.message);
      } else {
        console.log('OAuth response:', data);
      }
    };

    loginWithGoogle();
  }, []);

  return <div>Redirecting to Google Login...</div>;
}