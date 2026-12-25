import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  constellationNodes,
  skillCategories,
  type ConstellationNode,
  type SkillCategoryId,
} from '@/data/skills';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MOTION_EASE } from '@/lib/animations';
import { cn } from '@/lib/utils';
import './Skills.css';

type FilterId = 'all' | SkillCategoryId;

// Elliptical orbital radii (% of 1000 x 620 SVG viewBox)
const RING_RADII: Record<1 | 2 | 3, { rx: number; ry: number }> = {
  1: { rx: 20.5, ry: 21.5 },
  2: { rx: 33.5, ry: 34.5 },
  3: { rx: 45.2, ry: 44.5 },
};

function getNodePos(node: ConstellationNode): { x: number; y: number } {
  const { rx, ry } = RING_RADII[node.ring];
  const rad = (node.angleDeg * Math.PI) / 180;
  return {
    x: 50 + Math.cos(rad) * rx,
    y: 50 + Math.sin(rad) * ry,
  };
}

export function Skills() {
  const reducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [selectedId, setSelectedId] = useState<string>('pytorch');
  const [panelOpen, setPanelOpen] = useState<boolean>(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const categoryById = useMemo(
    () => new Map(skillCategories.map((c) => [c.id, c])),
    [],
  );

  const selectedNode = useMemo(
    () => constellationNodes.find((n) => n.id === selectedId) ?? constellationNodes[0],
    [selectedId],
  );

  const selectedCategory = categoryById.get(selectedNode.categoryId);

  const positionedNodes = useMemo(
    () => constellationNodes.map((node) => ({ node, pos: getNodePos(node) })),
    [],
  );

  // Curved quadratic Bezier links radiating from center to active category / hovered node
  const curvedLinks = useMemo(() => {
    const focusCat = selectedNode.categoryId;
    return positionedNodes.filter(
      ({ node }) =>
        node.id !== selectedNode.id &&
        (node.categoryId === focusCat || node.id === hoveredId),
    );
  }, [positionedNodes, selectedNode, hoveredId]);

  const handleSelect = (node: ConstellationNode) => {
    setSelectedId(node.id);
    setPanelOpen(true);
  };

  return (
    <section id="skills" className="section skills-orbit-section">
      <div className="container">
        <div className="skills-head-bar">
          <div className="section-heading mb-0">
            <span className="section-eyebrow">02 / Constellation</span>
            <h2 className="section-title">
              SKILLS <span className="serif-italic gradient-text">Universe</span>
            </h2>
            <p className="section-subtitle">
              An orbital map of my technical stack. Select any floating node to bring it into the
              glowing center and inspect its role.
            </p>
          </div>

          <div className="orbit-filters" role="tablist" aria-label="Filter skill orbit">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={cn('orbit-filter-btn', activeFilter === 'all' && 'active')}
              onClick={() => setActiveFilter('all')}
            >
              All
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                className={cn('orbit-filter-btn', activeFilter === cat.id && 'active')}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Orbital Constellation with Curved Connecting Lines & Glowing Central Node */}
        <div className="orbit-stage" aria-label="Interactive orbital skills constellation">
          <div className="orbit-ambient-glow" aria-hidden="true" />

          <svg
            className="orbit-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Three concentric champagne-gold orbital ellipses */}
            <ellipse cx="50" cy="50" rx="20.5" ry="21.5" className="orbit-ring" />
            <ellipse cx="50" cy="50" rx="33.5" ry="34.5" className="orbit-ring orbit-ring-dashed" />
            <ellipse cx="50" cy="50" rx="45.2" ry="44.5" className="orbit-ring orbit-ring-faint" />

            {/* Subtle tilted decorative bronze orbit */}
            <ellipse
              cx="50"
              cy="50"
              rx="41"
              ry="20"
              transform="rotate(-14 50 50)"
              className="orbit-ring orbit-ring-tilt"
            />

            {/* Curved orbital arcs connecting the glowing center to related nodes */}
            {curvedLinks.map(({ node, pos }) => {
              const midX = (50 + pos.x) / 2;
              const midY = (50 + pos.y) / 2;
              const ctrlX = midX + (pos.y - 50) * 0.18;
              const ctrlY = midY - (pos.x - 50) * 0.18;
              const isHover = hoveredId === node.id;

              return (
                <path
                  key={`arc-${node.id}`}
                  d={`M 50 50 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${pos.x.toFixed(1)} ${pos.y.toFixed(1)}`}
                  className={cn('orbit-arc', isHover && 'orbit-arc-bright')}
                />
              );
            })}
          </svg>

          {/* Glowing Central Selected Skill */}
          <button
            type="button"
            className="orbit-center-node"
            aria-label={`Selected skill: ${selectedNode.label}`}
            onClick={() => setPanelOpen((prev) => !prev)}
          >
            <span className="orbit-center-pulse" aria-hidden="true" />
            <span className="orbit-center-core">
              <span className="orbit-center-tag">{selectedNode.shortTag}</span>
              <span className="orbit-center-label">{selectedNode.label}</span>
            </span>
          </button>

          {/* Orbiting Floating Technology Nodes */}
          {positionedNodes.map(({ node, pos }, idx) => {
            if (node.id === selectedNode.id) return null;
            const cat = categoryById.get(node.categoryId);
            const matches = activeFilter === 'all' || node.categoryId === activeFilter;
            const isRelated = node.categoryId === selectedNode.categoryId;

            return (
              <button
                key={node.id}
                type="button"
                className={cn(
                  'orbit-node',
                  `orbit-size-${node.size}`,
                  isRelated && 'orbit-node-related',
                  hoveredId === node.id && 'orbit-node-hovered',
                  !matches && 'orbit-node-dimmed',
                )}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  '--node-color': cat?.color ?? '#e4c590',
                  '--float-delay': `${(idx % 6) * -1.1}s`,
                  '--float-dur': `${6.5 + (idx % 4) * 1.2}s`,
                } as React.CSSProperties}
                aria-label={`${node.label} — click to inspect`}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => handleSelect(node)}
              >
                <span className="orbit-node-float">
                  <span className="orbit-node-disc">
                    <span className="orbit-node-code">{node.shortTag}</span>
                  </span>
                  <span className="orbit-node-name">{node.label}</span>
                </span>
              </button>
            );
          })}

          {/* Compact Integrated Information Panel */}
          <AnimatePresence>
            {panelOpen && selectedCategory ? (
              <motion.aside
                key={selectedNode.id}
                className="orbit-panel"
                role="region"
                aria-label={`${selectedNode.label} information`}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
              >
                <div className="orbit-panel-top">
                  <span className="orbit-panel-cat">{selectedCategory.title}</span>
                  <button
                    type="button"
                    className="orbit-panel-close"
                    aria-label="Hide skill details"
                    onClick={() => setPanelOpen(false)}
                  >
                    <X size={14} />
                  </button>
                </div>
                <h3 className="orbit-panel-title">{selectedNode.label}</h3>
                <p className="orbit-panel-desc">{selectedNode.description}</p>
                <div className="orbit-panel-siblings">
                  {selectedCategory.items
                    .filter((item) => item !== selectedNode.label)
                    .map((sib) => (
                      <span key={sib} className="orbit-panel-chip">
                        {sib}
                      </span>
                    ))}
                </div>
              </motion.aside>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Tablet / Mobile Touch-Friendly Constellation Fallback */}
        <div className="orbit-mobile">
          <div className="orbit-mobile-center">
            <span className="orbit-center-tag">{selectedNode.shortTag}</span>
            <h3 className="orbit-mobile-title">{selectedNode.label}</h3>
            <p className="orbit-mobile-cat">{selectedCategory?.title}</p>
            <p className="orbit-mobile-desc">{selectedNode.description}</p>
          </div>

          <div className="orbit-mobile-chips">
            {constellationNodes
              .filter((n) => activeFilter === 'all' || n.categoryId === activeFilter)
              .map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className={cn(
                    'orbit-mobile-chip',
                    node.id === selectedNode.id && 'active',
                  )}
                  onClick={() => handleSelect(node)}
                >
                  {node.label}
                </button>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
