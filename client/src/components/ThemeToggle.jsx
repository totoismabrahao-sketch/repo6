import { Moon, Sun, Monitor } from 'lucide-react';
import './ThemeToggle.css';

function ThemeToggle({ theme, setTheme }) {
  const themes = [
    { value: 'light', icon: Sun, label: 'Claro' },
    { value: 'dark', icon: Moon, label: 'Escuro' },
    { value: 'system', icon: Monitor, label: 'Sistema' }
  ];

  return (
    <div className="theme-toggle">
      {themes.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          className={`theme-btn ${theme === value ? 'active' : ''}`}
          onClick={() => setTheme(value)}
          title={label}
        >
          <Icon size={18} />
        </button>
      ))}
    </div>
  );
}

export default ThemeToggle;
