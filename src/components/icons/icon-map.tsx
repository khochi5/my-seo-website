import {
  Search,
  MapPin,
  FileText,
  Globe,
  Wrench,
  Code2,
  ShoppingCart,
  Store,
  MessageSquare,
  Layout,
  Chrome,
  User,
  Building2,
  Headphones,
  UserCheck,
  Building,
  Target,
  Briefcase,
  MessageCircle,
  PenTool,
  Award,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  Search,
  MapPin,
  FileText,
  Globe,
  Wrench,
  Code2,
  ShoppingCart,
  Store,
  MessageSquare,
  Layout,
  Chrome,
  User,
  Building2,
  Headphones,
  UserCheck,
  Building,
  Target,
  Briefcase,
  MessageCircle,
  PenTool,
  Award,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = iconMap[name];
  if (!Icon) {
    return <Search {...props} />;
  }
  return <Icon {...props} />;
}
