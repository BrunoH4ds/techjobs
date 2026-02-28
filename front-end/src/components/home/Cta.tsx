import Link from "next/link";

interface CTASectionProps {
  title: React.ReactNode;
  description?: string;
  buttonLabel: string;
  buttonHref: string;
  paddingy?: boolean,
}

export default function CTASection({
  title,
  description,
  buttonLabel,
  buttonHref,
  paddingy = true,
}: CTASectionProps) {
  return (
    <section className={`text-center space-y-6 ${paddingy ? "py-16" : ""} px-6`}>
      <h2 className="text-4xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          {description}
        </p>
      )}

      <Link
        href={buttonHref}
        className="
          inline-flex
          items-center
          justify-center
          bg-primary
          text-black
          px-10 py-4
          rounded-xl
          font-semibold
          hover:bg-primary-hover
          transition-colors
        "
      >
        {buttonLabel}
      </Link>
    </section>
  );
}
