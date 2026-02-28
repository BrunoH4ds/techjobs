import { TablerIcon } from "@tabler/icons-react";

interface InfoItem {
  icon: TablerIcon;
  text: string;
}

interface InfoListCardProps {
  items: InfoItem[];
  bordered?: boolean;
  shadow?: boolean;
}

export default function InfoListCard({
  items,
  bordered = true,
  shadow = true,
}: InfoListCardProps) {
  return (
    <div
      className={`
        bg-gray-900
        rounded-2xl
        p-8
        ${bordered ? "border border-border" : ""}
        ${shadow ? "shadow-lg" : ""}
      `}
    >
      <ul className="space-y-4 text-gray-300">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-center gap-3"
          >
            <item.icon size={22} className="text-primary flex-shrink-0" />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
