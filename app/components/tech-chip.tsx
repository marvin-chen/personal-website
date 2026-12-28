import React from "react";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  SiAmazonwebservices,
  SiAnthropic,
  SiBootstrap,
  SiClaude,
  SiConfluence,
  SiCplusplus,
  SiCss3,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiJinja,
  SiKubernetes,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPydantic,
  SiPytest,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSupabase,
  SiSvelte,
  SiTableau,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";

interface BrandLogo {
  icon: IconType;
  colorClass: string;
}

// Only established brand and technology logos (no generic icons).
const brandLogos: Record<string, BrandLogo> = {
  Python: { icon: SiPython, colorClass: "text-[#3776AB] dark:text-[#5B9BD5]" },
  Java: { icon: FaJava, colorClass: "text-[#E76F00] dark:text-[#F89820]" },
  JavaScript: { icon: SiJavascript, colorClass: "text-[#C9A200] dark:text-[#F7DF1E]" },
  TypeScript: { icon: SiTypescript, colorClass: "text-[#3178C6] dark:text-[#60A5FA]" },
  "C++": { icon: SiCplusplus, colorClass: "text-[#00599C] dark:text-[#5C9CE6]" },
  "C/C++": { icon: SiCplusplus, colorClass: "text-[#00599C] dark:text-[#5C9CE6]" },
  "Anthropic SDK": { icon: SiAnthropic, colorClass: "text-ink" },
  Claude: { icon: SiClaude, colorClass: "text-[#D97757] dark:text-[#E89578]" },
  Pydantic: { icon: SiPydantic, colorClass: "text-[#E92063] dark:text-[#F45B8C]" },
  Pytest: { icon: SiPytest, colorClass: "text-[#0A9EDC] dark:text-[#38BDF8]" },
  TensorFlow: { icon: SiTensorflow, colorClass: "text-[#E26A00] dark:text-[#FF8F1F]" },
  PyTorch: { icon: SiPytorch, colorClass: "text-[#EE4C2C] dark:text-[#FF6B4A]" },
  "Scikit-learn": { icon: SiScikitlearn, colorClass: "text-[#D97706] dark:text-[#F7931E]" },
  React: { icon: SiReact, colorClass: "text-[#087EA4] dark:text-[#61DAFB]" },
  "Next.js": { icon: SiNextdotjs, colorClass: "text-ink" },
  "Node.js": { icon: SiNodedotjs, colorClass: "text-[#3C873A] dark:text-[#68A063]" },
  FastAPI: { icon: SiFastapi, colorClass: "text-[#009688] dark:text-[#2DD4BF]" },
  Supabase: { icon: SiSupabase, colorClass: "text-[#3ECF8E] dark:text-[#3ECF8E]" },
  PostgreSQL: { icon: SiPostgresql, colorClass: "text-[#336791] dark:text-[#60A5FA]" },
  AWS: { icon: SiAmazonwebservices, colorClass: "text-[#FF9900] dark:text-[#FBBF24]" },
  Git: { icon: SiGit, colorClass: "text-[#F05032] dark:text-[#F9735B]" },
  Pandas: { icon: SiPandas, colorClass: "text-[#150458] dark:text-[#A5B4FC]" },
  NumPy: { icon: SiNumpy, colorClass: "text-[#013243] dark:text-[#4DABCF]" },
  Confluence: { icon: SiConfluence, colorClass: "text-[#172B4D] dark:text-[#4C9AFF]" },
  Tableau: { icon: SiTableau, colorClass: "text-[#E97627] dark:text-[#F28E2B]" },
  HTML: { icon: SiHtml5, colorClass: "text-[#E34F26] dark:text-[#F16529]" },
  "HTML/CSS": { icon: SiHtml5, colorClass: "text-[#E34F26] dark:text-[#F16529]" },
  CSS: { icon: SiCss3, colorClass: "text-[#1572B6] dark:text-[#38BDF8]" },
  Bootstrap: { icon: SiBootstrap, colorClass: "text-[#7952B3] dark:text-[#A78BFA]" },
  Flask: { icon: SiFlask, colorClass: "text-ink" },
  Jinja2: { icon: SiJinja, colorClass: "text-[#B41717] dark:text-[#F87171]" },
  Docker: { icon: SiDocker, colorClass: "text-[#2496ED] dark:text-[#38BDF8]" },
  Kubernetes: { icon: SiKubernetes, colorClass: "text-[#326CE5] dark:text-[#60A5FA]" },
  Svelte: { icon: SiSvelte, colorClass: "text-[#FF3E00] dark:text-[#FF6A3D]" },
  Go: { icon: SiGo, colorClass: "text-[#00ADD8] dark:text-[#38BDF8]" },
};

export function TechChip({ name }: { name: string }) {
  const brand = brandLogos[name];
  const Icon = brand?.icon;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-2.5 py-0.5 text-caption text-body">
      {Icon && (
        <Icon
          className={`size-3.5 shrink-0 ${brand.colorClass}`}
          aria-hidden="true"
        />
      )}
      <span>{name}</span>
    </span>
  );
}
