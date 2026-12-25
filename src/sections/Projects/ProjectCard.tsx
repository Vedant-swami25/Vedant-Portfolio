import type { ProjectItem } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isSelected: boolean;
  onSelect: (project: ProjectItem) => void;
}

function PlatformSculpture({ id }: { id: string }) {
  switch (id) {
    case 'cropdoctor-ai':
      // Illuminated botanical glass dome with growing plant
      return (
        <svg viewBox="0 0 180 150" className="platform-object-svg" aria-hidden="true">
          <defs>
            <radialGradient id="domeGlow" cx="50%" cy="62%" r="46%">
              <stop offset="0%" stopColor="#9ec998" stopOpacity="0.48" />
              <stop offset="60%" stopColor="#4f744c" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#080604" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="glassDome" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3dfc0" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#a7c99f" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#cfa668" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="118" rx="54" ry="12" fill="url(#domeGlow)" />
          {/* Dome glass shell */}
          <path
            d="M42 115 C42 52, 62 24, 90 24 C118 24, 138 52, 138 115 Z"
            fill="url(#glassDome)"
            stroke="#d4c4a2"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <path
            d="M54 96 C54 58, 66 38, 76 34"
            fill="none"
            stroke="#f5e9d4"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          {/* Base rim */}
          <ellipse cx="90" cy="115" rx="48" ry="10" fill="#17120c" stroke="#cfa668" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Growing botanical plant inside */}
          <path d="M90 112 C90 92, 88 74, 90 54" fill="none" stroke="#9ec998" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M90 92 C72 86, 62 72, 68 62 C78 65, 86 76, 90 92 Z" fill="#88b882" fillOpacity="0.88" />
          <path d="M90 80 C108 74, 118 60, 112 50 C102 54, 94 65, 90 80 Z" fill="#a9d4a1" fillOpacity="0.9" />
          <path d="M90 62 C78 52, 76 40, 86 36 C91 44, 92 52, 90 62 Z" fill="#c2e4b9" fillOpacity="0.92" />
          <path d="M90 58 C100 48, 102 38, 94 35 C90 42, 89 50, 90 58 Z" fill="#9bc992" fillOpacity="0.9" />
        </svg>
      );

    case 'paypilot-ai':
      // Digital payment interface & floating financial cards/nodes
      return (
        <svg viewBox="0 0 180 150" className="platform-object-svg" aria-hidden="true">
          <defs>
            <linearGradient id="payCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#261c12" />
              <stop offset="100%" stopColor="#0e0a07" />
            </linearGradient>
          </defs>
          {/* Floating payment console frame */}
          <rect
            x="38"
            y="40"
            width="104"
            height="66"
            rx="8"
            fill="url(#payCard)"
            stroke="#e4c590"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
          <rect x="49" y="54" width="22" height="15" rx="3" fill="none" stroke="#cfa668" strokeWidth="1.2" />
          <line x1="49" y1="84" x2="112" y2="84" stroke="#f3dfc0" strokeOpacity="0.65" strokeWidth="2" />
          <line x1="49" y1="93" x2="86" y2="93" stroke="#9e8765" strokeOpacity="0.55" strokeWidth="1.6" />
          <circle cx="122" cy="60" r="7" fill="#cfa668" fillOpacity="0.35" stroke="#f3dfc0" strokeWidth="0.9" />
          <circle cx="129" cy="60" r="7" fill="#8c6239" fillOpacity="0.45" stroke="#e4c590" strokeWidth="0.9" />
          {/* Orbiting transaction tokens */}
          <circle cx="28" cy="66" r="6" fill="#18120c" stroke="#e4c590" strokeWidth="1" />
          <circle cx="152" cy="48" r="5" fill="#18120c" stroke="#f3dfc0" strokeWidth="1" />
          <path d="M34 64 C58 26, 122 22, 148 45" fill="none" stroke="#e4c590" strokeOpacity="0.45" strokeDasharray="3 4" />
        </svg>
      );

    case 'edumentor-ai':
      // Illuminated open book with warm glowing pages & knowledge sparks
      return (
        <svg viewBox="0 0 180 150" className="platform-object-svg" aria-hidden="true">
          <defs>
            <radialGradient id="bookLight" cx="50%" cy="68%" r="45%">
              <stop offset="0%" stopColor="#f5e3c2" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#080604" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="90" cy="84" rx="58" ry="38" fill="url(#bookLight)" />
          {/* Left open page */}
          <path
            d="M90 108 C72 98, 48 98, 28 106 L34 62 C52 54, 74 56, 90 66 Z"
            fill="#1e1710"
            stroke="#e4c590"
            strokeWidth="1.25"
          />
          {/* Right open page */}
          <path
            d="M90 108 C108 98, 132 98, 152 106 L146 62 C128 54, 106 56, 90 66 Z"
            fill="#241b12"
            stroke="#f3dfc0"
            strokeWidth="1.25"
          />
          {/* Center spine glow */}
          <line x1="90" y1="66" x2="90" y2="108" stroke="#f5e5cb" strokeWidth="1.4" />
          {/* Page text lines */}
          <path d="M44 74 C58 70, 72 71, 82 76 M42 84 C56 80, 71 81, 82 86 M40 94 C54 90, 70 91, 82 96" stroke="#e4c590" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
          <path d="M136 74 C122 70, 108 71, 98 76 M138 84 C124 80, 109 81, 98 86 M140 94 C126 90, 110 91, 98 96" stroke="#e4c590" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
          {/* Floating knowledge particles */}
          <circle cx="90" cy="40" r="3" fill="#f5e5cb" />
          <circle cx="72" cy="48" r="2" fill="#cfa668" />
          <circle cx="110" cy="44" r="2.2" fill="#e4c590" />
          <path d="M90 62 V44 M90 62 L74 50 M90 62 L108 46" stroke="#f3dfc0" strokeOpacity="0.32" strokeWidth="0.9" />
        </svg>
      );

    case 'autobuddy':
    default:
      // Futuristic sculpted bronze/silver 3D vehicle silhouette
      return (
        <svg viewBox="0 0 180 150" className="platform-object-svg" aria-hidden="true">
          <defs>
            <linearGradient id="carBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d8c3a2" stopOpacity="0.72" />
              <stop offset="45%" stopColor="#5e462d" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#140f0a" />
            </linearGradient>
          </defs>
          <ellipse cx="90" cy="112" rx="64" ry="8" fill="#000" fillOpacity="0.72" />
          {/* Aerodynamic chassis */}
          <path
            d="M24 102 C26 92, 42 84, 58 78 C72 62, 92 54, 116 58 C134 61, 146 76, 158 88 C162 94, 160 102, 150 104 L30 104 Z"
            fill="url(#carBody)"
            stroke="#f3dfc0"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
          {/* Canopy glass line */}
          <path
            d="M66 76 C78 63, 98 60, 118 64 C128 66, 134 74, 138 80 L66 78 Z"
            fill="#0d0a07"
            stroke="#e4c590"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
          {/* Light bar */}
          <line x1="146" y1="88" x2="157" y2="90" stroke="#f5e5cb" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="92" x2="36" y2="90" stroke="#cfa668" strokeWidth="1.8" strokeLinecap="round" />
          {/* Wheels */}
          <circle cx="56" cy="104" r="13" fill="#0d0a07" stroke="#e4c590" strokeWidth="1.4" />
          <circle cx="56" cy="104" r="6" fill="none" stroke="#cfa668" strokeWidth="1" />
          <circle cx="128" cy="104" r="13" fill="#0d0a07" stroke="#e4c590" strokeWidth="1.4" />
          <circle cx="128" cy="104" r="6" fill="none" stroke="#cfa668" strokeWidth="1" />
        </svg>
      );
  }
}

export function ProjectCard({ project, index, isSelected, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      className={cn(
        'stair-platform',
        `stair-step-${index}`,
        `stair-theme-${project.id}`,
        isSelected && 'stair-selected',
      )}
      onClick={() => onSelect(project)}
      aria-label={`Open ${project.title} project details`}
    >
      {/* Floating sculptural 3D object hovering above the pedestal */}
      <div className="platform-object-wrap">
        <div className="platform-overhead-beam" aria-hidden="true" />
        <PlatformSculpture id={project.id} />
      </div>

      {/* Elevated 3D architectural pedestal */}
      <div className="platform-prism">
        <div className="platform-deck" aria-hidden="true">
          <span className="platform-deck-index">{project.index}</span>
          {project.highlightMetric ? (
            <span className="platform-deck-metric">{project.highlightMetric.value}</span>
          ) : project.deployed ? (
            <span className="platform-deck-metric">LIVE</span>
          ) : null}
        </div>

        {/* Vertical front riser with integrated project name */}
        <div className="platform-front">
          <span className="platform-front-num">{project.index}</span>
          <span className="platform-front-title">{project.title}</span>
          <span className="platform-front-hint">View Details &rarr;</span>
        </div>

        {/* Side depth face */}
        <div className="platform-side" aria-hidden="true" />
      </div>

      {/* Inverted dark floor reflection */}
      <div className="platform-floor-reflection" aria-hidden="true" />
    </button>
  );
}
