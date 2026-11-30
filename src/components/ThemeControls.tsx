import { useSyncExternalStore } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

type Theme = 'system' | 'light' | 'dark';
const key = 'personal-site-theme';
const choices = [{ value: 'system', label: '跟随系统', Icon: Monitor }, { value: 'light', label: '浅色', Icon: Sun }, { value: 'dark', label: '深色', Icon: Moon }] as const;
function read(): Theme {
  try { const value = localStorage.getItem(key); return value === 'light' || value === 'dark' ? value : 'system'; } catch { return 'system'; }
}
function subscribe(callback: () => void) {
  window.addEventListener('site-theme-change', callback);
  window.addEventListener('storage', callback);
  return () => { window.removeEventListener('site-theme-change', callback); window.removeEventListener('storage', callback); };
}
function setTheme(value: string) {
  if (!['system', 'light', 'dark'].includes(value)) return;
  try { localStorage.setItem(key, value); } catch { /* Keep working when storage is unavailable. */ }
  document.documentElement.classList.toggle('dark', value === 'dark' || (value === 'system' && matchMedia('(prefers-color-scheme: dark)').matches));
  window.dispatchEvent(new Event('site-theme-change'));
}
export function ThemeControls({ segmented = false }: { segmented?: boolean }) {
  const theme = useSyncExternalStore(subscribe, read, () => 'system' as Theme);
  if (segmented) return (
    <ToggleGroup className="theme-choice" type="single" value={theme} onValueChange={setTheme} aria-label="外观主题">
      {choices.map(({ value, label, Icon }) => <ToggleGroupItem key={value} value={value} aria-label={label} title={label}><Icon /><span className="sr-only">{label}</span></ToggleGroupItem>)}
    </ToggleGroup>
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label="切换外观主题"><Sun /></Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8}>
        <DropdownMenuLabel>外观</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          {choices.map(({ value, label }) => <DropdownMenuRadioItem key={value} value={value}>{label}</DropdownMenuRadioItem>)}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
