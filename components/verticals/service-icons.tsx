import type { SVGProps } from "react";
import {
  BarChart3,
  Briefcase,
  Camera,
  Code2,
  Compass,
  FileText,
  Film,
  Globe,
  Layers,
  LayoutTemplate,
  Megaphone,
  MessageSquare,
  Mic,
  Newspaper,
  Palette,
  PenTool,
  PlayCircle,
  Radio,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Tv,
  Users,
  Video,
  Zap,
} from "lucide-react";

/** Custom crisp geometric SVG icons for capabilities without an exact Lucide match. */
export function GeofencePinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="11" r="2.5" />
      <path d="M12 3.5a7.5 7.5 0 0 0-7.5 7.5c0 4.5 7.5 9.5 7.5 9.5s7.5-5 7.5-9.5A7.5 7.5 0 0 0 12 3.5Z" />
      <path d="M4.5 19.5c2 1.2 4.6 1.8 7.5 1.8s5.5-.6 7.5-1.8" />
    </svg>
  );
}

export function FunnelFilterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z" />
    </svg>
  );
}

export function BillboardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="4" width="18" height="11" rx="2" />
      <path d="M12 15v6M8 21h8M7 9h6M7 12h4" />
    </svg>
  );
}

export function StageSpotlightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 4h4l-1 4H7L6 4ZM14 4h4l-1 4h-2l-1-4Z" />
      <path d="M8 8 4 20h16L16 8" />
      <path d="M10 16h4" />
    </svg>
  );
}

export function BrandGridIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="3" width="8" height="5" rx="1.5" />
      <rect x="13" y="10" width="8" height="11" rx="1.5" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" />
    </svg>
  );
}

export function CreatorSparkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 19.5a6.5 6.5 0 0 1 13 0" />
      <path d="M19 4v4M17 6h4" />
    </svg>
  );
}

export type ServiceIconName =
  | "search"
  | "megaphone"
  | "play"
  | "briefcase"
  | "code"
  | "target"
  | "message"
  | "layout"
  | "funnel"
  | "tv"
  | "geofence"
  | "chart"
  | "palette"
  | "pen"
  | "film"
  | "layers"
  | "brand-grid"
  | "camera"
  | "compass"
  | "radio"
  | "billboard"
  | "newspaper"
  | "shield"
  | "mic"
  | "users"
  | "creator"
  | "video"
  | "stage"
  | "globe"
  | "share"
  | "sparkles"
  | "file"
  | "trending"
  | "zap";

export function ServiceIcon({
  name,
  className = "size-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "search":
      return <Search className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "play":
      return <PlayCircle className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "target":
      return <Target className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "message":
      return <MessageSquare className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "layout":
      return <LayoutTemplate className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "funnel":
      return <FunnelFilterIcon className={className} />;
    case "tv":
      return <Tv className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "geofence":
      return <GeofencePinIcon className={className} />;
    case "chart":
      return <BarChart3 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "pen":
      return <PenTool className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "film":
      return <Film className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "brand-grid":
      return <BrandGridIcon className={className} />;
    case "camera":
      return <Camera className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "radio":
      return <Radio className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "billboard":
      return <BillboardIcon className={className} />;
    case "newspaper":
      return <Newspaper className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "mic":
      return <Mic className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "users":
      return <Users className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "creator":
      return <CreatorSparkIcon className={className} />;
    case "video":
      return <Video className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "stage":
      return <StageSpotlightIcon className={className} />;
    case "globe":
      return <Globe className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "share":
      return <Share2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "file":
      return <FileText className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "trending":
      return <TrendingUp className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "zap":
      return <Zap className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
