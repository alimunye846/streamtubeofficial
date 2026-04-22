import Link from 'next/link';
import { Home, Flame, Compass, Clock3, Bell } from 'lucide-react';

const items = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/?tab=trending', label: 'Trending', icon: Flame },
  { href: '/?tab=discover', label: 'Discover', icon: Compass },
  { href: '/?tab=watch-later', label: 'Watch Later', icon: Clock3 },
  { href: '/?tab=subscriptions', label: 'Subscriptions', icon: Bell },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="navGroup">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="navItem">
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
