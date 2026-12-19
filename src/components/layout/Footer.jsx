import { PROFILE } from '@/data';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-rose-500 to-pink-600 py-4 text-white shadow-lg backdrop-blur-lg">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
