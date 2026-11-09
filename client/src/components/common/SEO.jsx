import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Lightweight SPA SEO manager.
 * Updates document.title, meta description, keywords, canonical URL, and OpenGraph tags dynamically.
 */
export default function SEO({
  title = 'GameDev Grow | Game Development Studio & 3D Art | Hire Game Dev',
  description = 'GameDev Grow is an independent game development and 3D art studio for hire. Founded by Ansh Dhiman, Jaimin Morabiya, and Shakti. We engineer 3D game models, level environments, and full gameplay mechanics.',
  keywords = 'game dev, game development, game dev for work, hire game dev, game development studio, GameDev Grow, Ansh Dhiman, lazy piece, Jaimin Morabiya, leon, Shakti, Monk, 3D modeling, game assets, Darkest Ritual, Unity, Unreal Engine',
  canonicalPath = '',
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Update Title
    document.title = title;

    // 2. Helper to set or create meta tag
    const setMetaTag = (attribute, attrValue, content) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Update Standard Meta Tags
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);

    // 4. Update OpenGraph Tags
    const fullUrl = `https://gamedevgrow.com${canonicalPath || location.pathname}`;
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', 'GameDev Grow');

    // 5. Update Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    // 6. Update Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);
  }, [title, description, keywords, canonicalPath, location.pathname]);

  return null;
}
