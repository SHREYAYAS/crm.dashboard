// pages/_app.js
import '../styles/globals.css';
import { AuthProvider } from '@/context/AuthContext'; // Use path alias for reliability

function MyApp({ Component, pageProps }) {
  return (
    // Wrap the entire app
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}

export default MyApp;