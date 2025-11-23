import { siteConfig } from '@/lib/siteConfig';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          {/* Social Section */}
          <h3 className="text-xl font-semibold mb-4">Social</h3>
          <SocialLinks dark className="mb-6" />

          {/* GitHub Link */}
          <p className="text-gray-400 text-sm mb-4">
            <a
              href={siteConfig.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline hover:text-gray-300"
            >
              {siteConfig.footerText}
            </a>
          </p>

          {/* Copyright */}
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
