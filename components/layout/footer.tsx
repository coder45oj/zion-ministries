import { Mail, Phone } from "lucide-react";
import Brand from "../common/brand";
import Link from "next/link";
import FooterForm from "../common/footer-form";

const Footer = async () => {
  return (
    <footer className="bg-[#EFEFFFB2] pt-16 text-[#010000CC] md:pt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-10">
          {/* Brand */}
          <div className="space-y-3.5 sm:col-span-2 lg:col-span-3">
            <Brand />
            <h1 className="text-lg font-medium text-[#010000]">
              Zion Covenant Ministries
            </h1>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-none" />
                <p>+145 20442699</p>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-none" />
                <p>hello@zcm.com</p>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3.5 lg:col-span-2">
            <h1 className="text-lg font-medium text-[#010000]">Quick Links</h1>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/sermons">Sermons</Link>
              </li>
              <li>
                <Link href="/give">Give</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div className="space-y-3.5 lg:col-span-2">
            <h1 className="text-lg font-medium text-[#010000]">
              Service Times
            </h1>
            <ul className="space-y-3 text-sm">
              <li>Wednesday (6:00PM)</li>
              <li>Sunday (6:00PM)</li>
              <li>Special Service (6:00PM)</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3.5 lg:col-span-3">
            <h1 className="text-lg font-medium text-[#010000]">
              Stay Connected
            </h1>
            <p className="max-w-md text-sm">
              Subscribe to our newsletter for updates and inspiration.
            </p>
            <FooterForm />
          </div>
        </div>

        <div className="mt-10 border-t border-[#5757564D] py-5 text-center">
          <p className="text-center text-sm">
            © {new Date().getFullYear()} All rights reserved - Zion Covenant
            Ministries
          </p>
          {/* <div className="flex flex-wrap items-center justify-center gap-3">
            {generalSettings?.instagram && (
              <a
                href={generalSettings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-xs bg-[#57575633] p-1.5 transition-colors hover:bg-[#5757564D]"
              >
                <Image
                  src="/images/instagram.svg"
                  alt="Instagram"
                  height={18}
                  width={18}
                  className="shrink-0"
                />
              </a>
            )}
            {generalSettings?.youtube && (
              <a
                href={generalSettings.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-xs bg-[#57575633] p-1.5 transition-colors hover:bg-[#5757564D]"
              >
                <Image
                  src="/images/yt.svg"
                  alt="YouTube"
                  height={18}
                  width={18}
                  className="shrink-0"
                />
              </a>
            )}
            {generalSettings?.tiktok && (
              <a
                href={generalSettings.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-xs bg-[#57575633] p-1.5 transition-colors hover:bg-[#5757564D]"
              >
                <Image
                  src="/images/tiktok.svg"
                  alt="TikTok"
                  height={18}
                  width={18}
                  className="shrink-0"
                />
              </a>
            )}
            {generalSettings?.spotify && (
              <a
                href={generalSettings.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-xs bg-[#57575633] p-1.5 transition-colors hover:bg-[#5757564D]"
              >
                <Image
                  src="/images/spotify.svg"
                  alt="Spotify"
                  height={18}
                  width={18}
                  className="shrink-0"
                />
              </a>
            )}
            {generalSettings?.twitter && (
              <a
                href={generalSettings.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-xs bg-[#57575633] p-1.5 transition-colors hover:bg-[#5757564D]"
              >
                <Image
                  src="/images/x.svg"
                  alt="X"
                  height={18}
                  width={18}
                  className="shrink-0"
                />
              </a>
            )}
            {generalSettings?.facebook && (
              <a
                href={generalSettings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer rounded-xs bg-[#57575633] p-1.5 transition-colors hover:bg-[#5757564D]"
              >
                <Image
                  src="/images/facebook.svg"
                  alt="Facebook"
                  height={18}
                  width={18}
                  className="shrink-0"
                />
              </a>
            )} 
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
