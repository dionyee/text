import { useState, useEffect } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose } from '@/components/ui/sheet';
import { ThemeControls } from './ThemeControls';

export function MobileMenu({ hasWork, hasTool }: { hasWork: boolean; hasTool: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const media = matchMedia('(min-width: 801px)');
    const close = () => { if (media.matches) setOpen(false); };
    media.addEventListener('change', close);
    return () => media.removeEventListener('change', close);
  }, []);
  const links = [ ...(hasWork ? [{ href: '/#work', label: '实践' }] : []), ...(hasTool ? [{ href: '/#tools', label: '工具' }] : []), { href: '/about/', label: '关于' } ];
  return <Sheet open={open} onOpenChange={setOpen}>
    <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="打开导航菜单"><Menu /></Button></SheetTrigger>
    <SheetContent className="mobile-panel" side="right">
      <SheetHeader><SheetTitle>个人空间</SheetTitle><SheetDescription className="sr-only">页面导航和外观设置</SheetDescription></SheetHeader>
      <nav className="mobile-panel-links" aria-label="手机导航">
        {links.map(link => <SheetClose asChild key={link.href}><a href={link.href}>{link.label}<ArrowUpRight size={16} /></a></SheetClose>)}
      </nav>
      <div className="mobile-panel-theme"><ThemeControls segmented /></div>
    </SheetContent>
  </Sheet>;
}
