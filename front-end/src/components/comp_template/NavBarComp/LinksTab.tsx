import Link from "next/link";
import { usePathname } from "next/navigation";

interface LinksTabProps {
  isMobile?: boolean;
}

export default function LinksTab({ isMobile = false }: LinksTabProps) {
  const pathname = usePathname();

  const baseLink =
    "px-5 py-3 rounded-lg transition-colors duration-200";

  const active =
    "bg-primary text-black";

  const inactive =
    "text-foreground hover:text-black hover:bg-accent";

  return (
    <ul
      className={`
        ${isMobile 
          ? `
            flex flex-col gap-6
          `
          : "flex items-center gap-3"
        }
      `}
    >
      <li>
        <Link
          href="/"
          className={`${baseLink} ${
            pathname === "/" ? active : inactive
          }`}
        >
          Home
        </Link>
      </li>

      <li>
        <Link
          href="/vagas"
          className={`${baseLink} ${
            pathname === "/vagas" ? active : inactive
          }`}
        >
          Vagas
        </Link>
      </li>
    </ul>
  );
}
