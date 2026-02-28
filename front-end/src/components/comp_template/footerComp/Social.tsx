import {
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandInstagram,
} from "@tabler/icons-react";
import Link from "next/link";

export default function Social() {
  const baseStyle = `
    p-3 rounded-lg
    border border-border
    transition-colors duration-200
    hover:bg-primary
    hover:text-black
  `;

  return (
    <div className="flex gap-4 justify-center">
      {/* Instagram */}
      <Link
        href="https://www.instagram.com/bruno_h4ds"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className={baseStyle}
      >
        <IconBrandInstagram size={28} />
      </Link>

      {/* Facebook */}
      <Link
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className={baseStyle}
      >
        <IconBrandFacebook size={28} />
      </Link>

      {/* Github */}
      <Link
        href="https://github.com/BrunoH4ds"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Github"
        className={baseStyle}
      >
        <IconBrandGithub size={28} />
      </Link>
    </div>
  );
}
