import { Sun, Moon, Monitor } from 'lucide-react';

const OPTIONS = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="inline-flex items-center rounded-xl bg-zinc-100 dark:bg-[#151923] border border-zinc-200 dark:border-white/10 p-1"
    >
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            aria-label={`Switch to ${opt.label} theme`}
            aria-pressed={active}
            title={`${opt.label} theme`}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              active
                ? 'bg-white dark:bg-[#08090D] text-zinc-900 dark:text-[#F5F5F5] shadow-sm'
                : 'text-zinc-500 dark:text-[#A1A1AA] hover:text-zinc-900 dark:hover:text-[#F5F5F5]'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        );
      })}
    </div>
  );
}

