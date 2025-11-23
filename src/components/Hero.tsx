import Image from 'next/image';
import { siteConfig } from '@/lib/siteConfig';
import { getImagePath } from '@/lib/utils';
import SocialLinks from './SocialLinks';

export default function Hero() {
  return (
    <section className="pt-24 pb-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className="mb-6">
            <Image
              src={getImagePath(siteConfig.profileImage)}
              alt={siteConfig.name}
              width={250}
              height={250}
              className="rounded-full object-cover"
              priority
            />
          </div>

          {/* Name */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {siteConfig.name}
          </h1>

          {/* Subheading */}
          <p className="text-lg text-gray-600 mb-4">
            {siteConfig.subHeading}
          </p>

          {/* Social Links */}
          <SocialLinks className="mb-6" />

          {/* Bio */}
          <p className="max-w-2xl text-gray-700 leading-relaxed">
            {siteConfig.bio}
          </p>
        </div>
      </div>
    </section>
  );
}
