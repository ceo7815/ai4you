import type { SVGProps } from "react";
import {
  ArrowRight, AudioLines, BadgeCheck, Banknote, BellRing, Bot, Box, Boxes, BrainCircuit, Building2, CalendarDays,
  ChartColumn, Check, ChevronDown, Clapperboard, Clock, Compass, Contact, Cpu, Database, FileText, Globe, GraduationCap,
  Handshake, Headset, Image as ImageIcon, KeyRound, Languages, Layers, LayoutGrid, LifeBuoy, ListChecks, Mail, Map, MapPin,
  Megaphone, Menu, MessageCircle, MessageSquareText, MessagesSquare, Minus, MonitorPlay, Package, PenLine, Phone, PlugZap,
  Plus, RefreshCw, Repeat, Rocket, Search, Server, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Target, TrendingUp,
  Truck, UserCheck, UserRound, Users, Workflow, X, type LucideIcon,
} from "lucide-react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 24) => ({
  width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2,
  strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, focusable: false,
});
/* Brand glyphs drawn in the same 2px stroke style as the Figma "Web Icon/Social" set (lucide removed brand icons). */
const Instagram = ({ size, ...p }: P) => (<svg {...base(size)} {...p}><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><path d="M17.5 6.5h.01" /></svg>);
const Facebook = ({ size, ...p }: P) => (<svg {...base(size)} {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>);
const Linkedin = ({ size, ...p }: P) => (<svg {...base(size)} {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>);
const Tiktok = ({ size, ...p }: P) => (<svg {...base(size)} {...p}><path d="M9 12a4 4 0 1 0 4 4V3c.5 2.6 2.4 4.6 5 5" /></svg>);
const Youtube = ({ size, ...p }: P) => (<svg {...base(size)} {...p}><path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></svg>);
const Whatsapp = ({ size, ...p }: P) => (<svg {...base(size)} {...p}><path d="M3 21l1.65-3.8A9 9 0 1 1 7.6 20.1L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>);

const lucide: Record<string, LucideIcon> = {
  "Arrow Right": ArrowRight, "Audio Lines": AudioLines, "Badge Check": BadgeCheck, Banknote, "Bell Ring": BellRing, Box, Boxes,
  "Brain Circuit": BrainCircuit, "Building 2": Building2, "Calendar Days": CalendarDays, "Chart Column": ChartColumn, Check,
  "Chevron Down": ChevronDown, Clock, Contact, Cpu, Database, "File Text": FileText, Globe, "Graduation Cap": GraduationCap,
  Handshake, Headset, Image: ImageIcon, "Key Round": KeyRound, Languages, Layers, "Layout Grid": LayoutGrid, "Life Buoy": LifeBuoy,
  "List Checks": ListChecks, Mail, Map, "Map Pin": MapPin, Megaphone, Menu, "Message Circle": MessageCircle,
  "Message Square Text": MessageSquareText, Minus, "Monitor Play": MonitorPlay, Package, "Pen Line": PenLine, Phone,
  "Plug Zap": PlugZap, Plus, "Refresh Cw": RefreshCw, Repeat, Rocket, Search, Server, "Shield Check": ShieldCheck,
  "Shopping Cart": ShoppingCart, Smartphone, Sparkles, Target, "Trending Up": TrendingUp, Truck, "User Check": UserCheck,
  "User Round": UserRound, Users, Workflow, X,
  /* Figma "Icon/*" service set: identical geometry to these lucide icons. */
  Agents: Bot, Conversational: MessagesSquare, Video: Clapperboard, Systems: Workflow, Strategy: Compass,
};
const brand: Record<string, (p: P) => React.ReactElement> = {
  "Social Instagram": Instagram, "Social Facebook": Facebook, "Social Linkedin": Linkedin, "Social Tiktok": Tiktok,
  "Social Whatsapp": Whatsapp, Youtube,
};
/** Arrows point with the reading direction. */
const directional = new Set(["Arrow Right"]);

export function Icon({ name, size = 24, className }: { name?: string; size?: number; className?: string }) {
  if (!name) return null;
  const B = brand[name];
  if (B) return <B size={size} className={className} />;
  const L = lucide[name] ?? Sparkles;
  const cls = [className, directional.has(name) ? "rtl:-scale-x-100" : ""].filter(Boolean).join(" ");
  return <L size={size} strokeWidth={2} className={cls || undefined} aria-hidden focusable={false} />;
}
