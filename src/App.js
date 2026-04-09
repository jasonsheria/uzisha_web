import React, { useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useSearchParams, 
  useParams,
  useLocation
} from 'react-router-dom';

// --- CONFIGURATION GLOBALE UZISHA ---
const CONFIG = {
  APP_NAME: "Uzisha",
  SCHEME: "uzisha",
  PACKAGE_ID: "com.uzisha.app",
  APPLE_ID: "VOTRE_ID_APPLE", // À remplacer après création sur App Store Connect
};

const RedirectLogic = () => {
  const [searchParams] = useSearchParams();
  const { id: pathId } = useParams();
  const location = useLocation();
  
  // 1. Détecter le type de contenu basé sur la route
  const isProperty = location.pathname.includes('/property');
  const isBoutique = location.pathname.includes('/boutique');
  const isLogin = location.pathname.includes('/login');
  const id = pathId || searchParams.get('id');

  useEffect(() => {
    // 2. Construire l'URL de redirection (Deep Link)
    let deepLink = `${CONFIG.SCHEME}://`;
    
    if (isLogin) {
      deepLink += "(admin)/home"; // Redirige vers le dashboard admin
    } else if (isProperty && id) {
      deepLink += `property/${id}`;
    } else if (isBoutique && id) {
      deepLink += `boutique/${id}`;
    } else {
      deepLink += "home"; // Fallback vers l'accueil
    }

    // 3. URLs des Stores
    const playStoreUrl = `https://play.google.com/store/apps/details?id=${CONFIG.PACKAGE_ID}`;
    const appStoreUrl = `https://apps.apple.com/app/id${CONFIG.APPLE_ID}`;

    // Tentative d'ouverture immédiate
    window.location.href = deepLink;

    // Fallback : Si l'app n'est pas installée, rediriger vers le store après 2.5s
    const timer = setTimeout(() => {
      const userAgent = navigator.userAgent || navigator.vendor;

      if (/android/i.test(userAgent)) {
        window.location.href = playStoreUrl;
      } else if (/iPad|iPhone|iPod/.test(userAgent)) {
        window.location.href = appStoreUrl;
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [id, isProperty, isLogin]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>{CONFIG.APP_NAME}</h1>
        <div style={styles.spinner}></div>
        <p style={styles.text}>
          {isLogin 
            ? "Connexion en cours dans l'application..." 
            : `Ouverture de ${isProperty ? 'l\'article' : 'la boutique'} dans l'application...`}
        </p>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Route pour les Boutiques : https://uzisha.com/boutique/ID */}
        <Route path="/boutique/:id" element={<RedirectLogic />} />
        
        {/* Route pour les Articles : https://uzisha.com/property/ID */}
        <Route path="/property/:id" element={<RedirectLogic />} />
        
        {/* Route pour le Login : https://uzisha.com/login */}
        <Route path="/login" element={<RedirectLogic />} />
        
        {/* Route par défaut (Acceuil ou avec ?id=) */}
        <Route path="/" element={<RedirectLogic />} />
        
        <Route path="/demo" element={<div>Page Demo Uzisha</div>} />
      </Routes>
    </Router>
  );
}

// --- STYLES ---
const styles = {
  container: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#050505', color: 'white', fontFamily: 'sans-serif' },
  card: { textAlign: 'center', padding: '40px', borderRadius: '32px', backgroundColor: '#111', border: '1px solid #222', width: '85%', maxWidth: '400px' },
  title: { fontSize: '28px', fontWeight: '900', marginBottom: '20px', letterSpacing: '-1px', color: '#FFF' },
  spinner: { width: '45px', height: '45px', border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid #00C2FF', borderRadius: '50%', margin: '0 auto 25px', animation: 'spin 0.8s linear infinite' },
  text: { color: '#AAA', fontSize: '15px', lineHeight: '1.5' }
};

// Injection de l'animation spin
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
  document.head.appendChild(styleSheet);
}

export default App;