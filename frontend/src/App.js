import React, { useEffect } from 'react';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import OurApproachPage from './pages/OurApproachPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import RefundPolicy from './pages/RefundPolicy';
import ConfidentialityCommitment from './pages/ConfidentialityCommitment';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function ContactFormEmbed() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://api.banana.health/js/form_embed.js';
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <div className="contact-form-embed">
      <iframe
        src="https://api.banana.health/widget/form/F7lvsWn2jOPii1ECCA5G"
        style={{ width: '100%', height: 434, border: 'none', borderRadius: 8 }}
        id="inline-F7lvsWn2jOPii1ECCA5G"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Banana Wellness Contact Form"
        data-height="434"
        data-layout-iframe-id="inline-F7lvsWn2jOPii1ECCA5G"
        data-form-id="F7lvsWn2jOPii1ECCA5G"
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Banana Wellness Contact Form"
      />
    </div>
  );
}

function NotFound({ onNotFound, children }) {
  onNotFound?.();
  return children;
}

function App({ onNotFound }) {
  return (
    <div className="App">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/our-approach" element={<OurApproachPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/confidentiality" element={<ConfidentialityCommitment />} />
        {['/contact-form', '/contact-form.html'].map((path) => (
          <Route key={path} path={path} element={
            <>
              <Helmet>
                <title>Contact Us | Banana Health</title>
                <meta name="description" content="Have questions or need support? Contact the Banana Health team today through our online contact form. We are dedicated to assisting you promptly." />
                <link rel="canonical" href="https://www.banana.health/contact-form" />
              </Helmet>
              <Header />
              <main className="contact-page">
                <h1>Get in Touch With Us</h1>
                <p>
                  Have questions or need medical support? Contact the Banana Health care team today through our online contact form.
                  We are dedicated to assisting you promptly.
                </p>
                <ContactFormEmbed />
              </main>
              <Footer />
            </>
          } />
        ))}
        <Route path="*" element={
          <NotFound onNotFound={onNotFound}>
            <Helmet>
              <title>404 | Banana Health</title>
              <meta name="robots" content="noindex" />
            </Helmet>
            <Header />
            <main className="not-found-page">
              <h1>Page not found</h1>
              <p>The page you are looking for doesn't exist.</p>
              <Link className="not-found-home" to="/">Back to homepage</Link>
            </main>
            <Footer />
          </NotFound>
        } />
      </Routes>
    </div>
  );
}

export default App;