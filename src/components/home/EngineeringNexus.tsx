import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { NexusNode } from "@/types/site";

interface EngineeringNexusProps {
  nodes: readonly NexusNode[];
}

export function EngineeringNexus({ nodes }: EngineeringNexusProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedNodeId, setSelectedNodeId] = useState<NexusNode["id"] | null>(null);
  const [previewNodeId, setPreviewNodeId] = useState<NexusNode["id"] | null>(null);
  const [motionReady, setMotionReady] = useState(false);
  const activeNodeId = previewNodeId ?? selectedNodeId;
  const activeNode = nodes.find((node) => node.id === activeNodeId) ?? nodes[0];

  useEffect(() => {
    setMotionReady(true);
  }, []);

  function clearActiveNode() {
    setPreviewNodeId(null);
    setSelectedNodeId(null);
  }

  function handleNodeActivation(nodeId: NexusNode["id"]) {
    setPreviewNodeId(null);
    setSelectedNodeId((currentNodeId) => (currentNodeId === nodeId ? null : nodeId));
  }

  return (
    <section
      className={`engineering-nexus${motionReady ? " engineering-nexus--ready" : ""}`}
      aria-labelledby="engineering-nexus-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          clearActiveNode();
          event.currentTarget.querySelector<HTMLElement>(".nexus-core")?.focus();
        }
      }}
    >
      <div className="nexus-heading">
        <p className="type-metadata font-mono">Engineering nexus</p>
        <h2 id="engineering-nexus-title" className="sr-only">
          Engineering disciplines
        </h2>
      </div>
      <div className="nexus-map">
        <svg className="nexus-connections" viewBox="0 0 100 100" aria-hidden="true">
          {nodes.map((node, index) => {
            const angle = -90 + index * 60;
            const x = 50 + 35 * Math.cos((angle * Math.PI) / 180);
            const y = 50 + 35 * Math.sin((angle * Math.PI) / 180);

            return (
              <line
                key={node.id}
                className={activeNodeId === node.id ? "nexus-connection is-active" : "nexus-connection"}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
              />
            );
          })}
        </svg>
        <button className="nexus-core" type="button" onClick={clearActiveNode} aria-label="Clear nexus selection">
          <span>HP</span>
          <small>THE ENGINEER</small>
        </button>
        <div className="nexus-nodes" aria-label="Engineering disciplines">
          {nodes.map((node, index) => {
            const isActive = activeNodeId === node.id;

            return (
              <motion.button
                key={node.id}
                className={`nexus-node nexus-node--${index}${isActive ? " is-active" : ""}`}
                type="button"
                aria-pressed={selectedNodeId === node.id}
                onClick={() => handleNodeActivation(node.id)}
                onFocus={() => setPreviewNodeId(node.id)}
                onBlur={() => setPreviewNodeId(null)}
                onMouseEnter={() => setPreviewNodeId(node.id)}
                onMouseLeave={() => setPreviewNodeId(null)}
                animate={prefersReducedMotion ? undefined : { scale: isActive ? 1.04 : 1 }}
                transition={{ duration: 0.16 }}
              >
                {node.label}
              </motion.button>
            );
          })}
        </div>
      </div>
      <div className="nexus-description" aria-live="polite">
        <p className="type-metadata font-mono">{activeNode?.label}</p>
        <p>{activeNode?.description}</p>
      </div>
    </section>
  );
}
