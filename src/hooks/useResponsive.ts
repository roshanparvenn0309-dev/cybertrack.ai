import { useEffect, useState } from 'react';

const breakpoints = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
};

const useResponsive = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < breakpoints.mobile);
  const [isTablet, setIsTablet] = useState(window.innerWidth >= breakpoints.mobile && window.innerWidth < breakpoints.desktop);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= breakpoints.desktop);

  const handleResize = () => {
    setIsMobile(window.innerWidth < breakpoints.mobile);
    setIsTablet(window.innerWidth >= breakpoints.mobile && window.innerWidth < breakpoints.desktop);
    setIsDesktop(window.innerWidth >= breakpoints.desktop);
  };

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return { isMobile, isTablet, isDesktop };
};

export default useResponsive;