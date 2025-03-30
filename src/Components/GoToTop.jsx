import { useState, useEffect } from 'react';
import { GoMoveToTop } from 'react-icons/go';

const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 20) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <button
      id="scrollToTopButton"
      className={`fixed bottom-5 right-5 bg-secondary text-primary px-4 py-4 rounded-md shadow-md ${visible ? 'block' : 'hidden'} z-50 animate-bounce`}
      onClick={scrollToTop}
    >
      <GoMoveToTop/>
    </button>
  );
};

export default ScrollToTopButton;