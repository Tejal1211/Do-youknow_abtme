import { Linkedin } from "lucide-react";
import {
  siC,
  siCmake,
  siCodechef,
  siCodeforces,
  siCplusplus,
  siFirebase,
  siGit,
  siGithub,
  siLeetcode,
  siLinux,
  siLlvm,
  siMongodb,
  siMysql,
  siOpencv,
  siPython,
} from "simple-icons";

import type { PlatformKey } from "@/lib/portfolio-data";

function PathIcon({ path, className }: { path: string; className?: string | undefined }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={path} />
    </svg>
  );
}

export function PlatformIcon({
  platform,
  className,
}: {
  platform: PlatformKey;
  className?: string | undefined;
}) {
  switch (platform) {
    case "github":
      return <PathIcon path={siGithub.path} className={className} />;
    case "linkedin":
      return <Linkedin className={className} aria-hidden />;
    case "leetcode":
      return <PathIcon path={siLeetcode.path} className={className} />;
    case "codeforces":
      return <PathIcon path={siCodeforces.path} className={className} />;
    case "codechef":
      return <PathIcon path={siCodechef.path} className={className} />;
  }
}

const techPaths: Record<string, string> = {
  "C++": siCplusplus.path,
  C: siC.path,
  Python: siPython.path,
  LLVM: siLlvm.path,
  CMake: siCmake.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  "Linux/Unix": siLinux.path,
  MySQL: siMysql.path,
  MongoDB: siMongodb.path,
  Firebase: siFirebase.path,
  OpenCV: siOpencv.path,
};

/** Logo for a technology when a recognisable one exists; otherwise nothing. */
export function TechIcon({ name, className }: { name: string; className?: string | undefined }) {
  const path = techPaths[name];
  if (!path) return null;
  return <PathIcon path={path} className={className} />;
}
