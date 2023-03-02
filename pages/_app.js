import Layout from "../Component/Layout/Layout";
import { AuthProvider } from "../Contexts/AuthContext";
import { LanguageProvider } from "../Contexts/LanguageContext";
import i18n from "../i18n";
import "../public/globals.css";

function MyApp({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <AuthProvider>

      <Layout>
        <Component {...pageProps} />
      </Layout>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default MyApp;
