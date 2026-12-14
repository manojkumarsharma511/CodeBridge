import {
  Code2,
  Globe,
  Layers,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { ServiceItem } from "@/types";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "Globe":
      return <Globe className={className} aria-hidden="true" />;
    case "ShoppingBag":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "Code2":
      return <Code2 className={className} aria-hidden="true" />;
    case "Layers":
      return <Layers className={className} aria-hidden="true" />;
    case "Smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "PenTool":
      return <PenTool className={className} aria-hidden="true" />;
    case "Workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "ShieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
