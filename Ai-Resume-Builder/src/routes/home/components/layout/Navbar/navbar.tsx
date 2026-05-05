import React from 'react';
import { useNavigate } from 'react-router-dom';
import DesktopNavbar from './desktop-navbar';
import MobileNavbar from './mobile-navbar';
import {
  HomeOutlined,
  InfoCircleOutlined,
  CustomerServiceOutlined,
  ContactsOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { supabase } from 'core/lib/supabaseClient';
import { useEffect, useState } from 'react';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setIsLoggedIn(!!data.session);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setIsLoggedIn(!!session);
    });
    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);
  const handleCreateCVNavigation = () => {
    navigate('/create-cv');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const navLinks = [
    { href: '/', label: 'Home', icon: <HomeOutlined /> },
    { href: '/about', label: 'About', icon: <InfoCircleOutlined /> },
    { href: '/services', label: 'Services', icon: <CustomerServiceOutlined /> },
    { href: '/contact', label: 'Contact', icon: <ContactsOutlined /> },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md p-4 rounded-b-lg">
        <div className="flex items-center justify-between">
          <DesktopNavbar
            navLinks={navLinks}
            handleLogin={handleLogin}
            handleCreateCVNavigation={handleCreateCVNavigation}
            isLoggedIn={isLoggedIn}
          />
          <MobileNavbar
            navLinks={navLinks}
            handleLogin={handleLogin}
            handleCreateCVNavigation={handleCreateCVNavigation}
            isLoggedIn={isLoggedIn}
          />
        </div>
      </header>

      <div className="pt-[80px]"></div>
    </>
  );
};

export default Navbar;
