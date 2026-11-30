import { PanelsTopLeft, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
export function ToolCard() {
  return <Card className="tool-card" data-tool-card>
    <PanelsTopLeft className="tool-icon" strokeWidth={1.6} aria-hidden="true" />
    <CardHeader><CardTitle>Web to Figma</CardTitle><CardDescription>持续迭代网页采集与 Figma 导入体验。</CardDescription></CardHeader>
    <CardContent>在已有工具的基础上，继续打磨设计与网页之间的连接。</CardContent>
    <CardFooter><a className="text-link" href="/tools/web-to-figma/">了解更多<ChevronRight aria-hidden="true" /></a></CardFooter>
  </Card>;
}
