import { useEffect } from 'react';

const Favicon = () => {
  useEffect(() => {
    // Set favicon dynamically
    const link = document.querySelector("link[rel~='icon']");
    if (!link) {
      const newLink = document.createElement('link');
      newLink.rel = 'icon';
      newLink.href = '/favicon.svg';
      document.head.appendChild(newLink);
    }
  }, []);

  return null;
};

export default Favicon;