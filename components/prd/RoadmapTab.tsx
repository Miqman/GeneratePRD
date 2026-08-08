"use client";

import { useEffect, useState, useMemo } from "react";
import {
  Search, ShoppingCart, History, User, LayoutDashboard, Bell, Settings,
  Map, Calendar, MessageSquare, CreditCard, Star, Package, FileText,
  BarChart, Shield, Zap, Globe, Layers, RefreshCw, Loader2, Maximize2,
  Check, ListTodo,
} from "lucide-react";
import type { RoadmapFeature, PrdTask } from "@/lib/types";
import { FeatureDetailPanel } from "./FeatureDetailPanel";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  useReactFlow,
  Handle,
  Position,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const ICON_MAP: Record<string, React.ElementType> = {
  Search, ShoppingCart, History, User, LayoutDashboard, Bell, Settings,
  Map, Calendar, MessageSquare, CreditCard, Star, Package, FileText,
  BarChart, Shield, Zap, Globe, Layers,
};

// ============================================================
// Custom Nodes matching Padel Booking Mind-Map Layout
// ============================================================

function RootNode({ data }: { data: { label: string } }) {
  return (
    <div className="w-52 bg-surface-container rounded-2xl border border-primary/40 p-4 shadow-xl text-left relative">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <FileText className="w-3.5 h-3.5 text-primary" />
        </div>
        <span className="text-[10px] text-text-secondary font-mono tracking-wider">PRD ROADMAP</span>
      </div>
      <p className="text-sm font-bold text-on-surface leading-snug truncate">{data.label}</p>
      <p className="text-[11px] text-text-secondary mt-1 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        Perencanaan
      </p>
      <Handle type="source" position={Position.Right} className="!bg-primary !w-2.5 !h-2.5 !border-surface-container" />
    </div>
  );
}

function FeaturePhaseNode({ data }: { data: { feature: RoadmapFeature; isSelected: boolean } }) {
  const { feature, isSelected } = data;
  if (!feature) return null;

  const Icon = ICON_MAP[feature.icon] || Layers;
  const tasks = feature.tasks || [];
  const taskCount = tasks.length;
  const doneCount = tasks.filter((t: PrdTask) => t.status === "selesai").length;
  const phaseLabel = (feature.phase || "FASE 1").toUpperCase();
  const displayName = feature.name.replace(/^(fase|phase)\s+\d+\s*:\s*/i, "");

  return (
    <div
      className={`w-64 text-left p-4 rounded-2xl border bg-surface-container shadow-lg transition-all duration-200 relative ${isSelected
        ? "border-primary bg-primary/5 shadow-primary/10"
        : "border-border-subtle hover:border-primary/40"
        }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-primary/60 !w-2.5 !h-2.5 !border-surface-container" />

      {/* Top row: Icon + Feature Name & Phase Badge */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0" title={feature.name}>
          <div className="p-1.5 rounded-lg bg-surface-container-high border border-border-subtle shrink-0">
            <Icon className="w-4 h-4 text-primary" />
          </div>
          <span className="text-xs font-bold text-on-surface truncate">{displayName}</span>
        </div>
        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-500 border border-red-500/30 uppercase shrink-0">
          {phaseLabel}
        </span>
      </div>

      {/* Status & Counter Row */}
      <div className="flex items-center justify-between text-[10px] text-text-secondary mt-3 pt-2.5 border-t border-border-subtle/50">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/50" />
          Direncanakan
        </span>
        <span className="font-mono text-[10px] text-text-secondary flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full border border-text-secondary/50 inline-block" />
          {doneCount}/{taskCount}
        </span>
      </div>

      <Handle type="source" position={Position.Right} className="!bg-primary/60 !w-2.5 !h-2.5 !border-surface-container" />
    </div>
  );
}

function SubFeatureCardNode({ data }: { data: { feature: RoadmapFeature } }) {
  const { feature } = data;
  if (!feature) return null;

  const subFeatures = feature.subFeatures || [];

  return (
    <div className="w-64 text-left p-4 rounded-2xl border border-border-subtle bg-surface-container shadow-lg relative">
      <Handle type="target" position={Position.Left} className="!bg-primary/60 !w-2.5 !h-2.5 !border-surface-container" />

      {/* Card Header */}
      <div className="text-[10px] font-bold font-mono tracking-wider text-text-secondary uppercase flex items-center gap-1.5 mb-3">
        <Layers className="w-3.5 h-3.5 text-text-secondary" />
        <span>SUB FITUR</span>
      </div>

      {/* List of sub-features */}
      <div className="space-y-1.5">
        {subFeatures.length > 0 ? (
          subFeatures.map((sub, idx) => (
            <div
              key={idx}
              className="bg-surface-container-high rounded-xl px-3 py-2 text-xs text-on-surface/90 border border-border-subtle/40 flex items-center gap-2"
            >
              <span className="text-text-secondary text-[10px]">•</span>
              <span className="truncate font-medium">{sub.name}</span>
            </div>
          ))
        ) : (
          <div className="text-xs text-text-secondary/60 italic py-1">Tidak ada sub fitur</div>
        )}
      </div>

      {/* Footer */}
      {subFeatures.length > 0 && (
        <div className="mt-2.5 text-right">
          <span className="text-[10px] text-text-secondary font-mono">
            Lihat semua ({subFeatures.length}) &gt;
          </span>
        </div>
      )}

      <Handle type="source" position={Position.Right} className="!bg-primary/60 !w-2.5 !h-2.5 !border-surface-container" />
    </div>
  );
}

function TasksCardNode({ data }: { data: { feature: RoadmapFeature } }) {
  const { feature } = data;
  if (!feature) return null;

  const tasks = feature.tasks || [];
  const taskCount = tasks.length;
  const doneCount = tasks.filter((t: PrdTask) => t.status === "selesai").length;

  return (
    <div className="w-72 text-left p-4 rounded-2xl border border-border-subtle bg-surface-container shadow-lg relative">
      <Handle type="target" position={Position.Left} className="!bg-primary/60 !w-2.5 !h-2.5 !border-surface-container" />

      {/* Card Header */}
      <div className="flex items-center justify-between text-[10px] font-bold font-mono tracking-wider text-text-secondary uppercase mb-3">
        <div className="flex items-center gap-1.5 text-primary">
          <ListTodo className="w-3.5 h-3.5" />
          <span>TASKS</span>
        </div>
        <span className="text-text-secondary">{doneCount}/{taskCount}</span>
      </div>

      {/* Checkbox List of Tasks */}
      <div className="space-y-1.5">
        {tasks.length > 0 ? (
          tasks.map((task, idx) => (
            <div
              key={task.id || idx}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-surface-container-high border border-border-subtle/40 text-xs text-on-surface/90"
            >
              {task.status === "selesai" ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : task.status === "dikerjakan" ? (
                <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin shrink-0" />
              ) : (
                <div className="w-3 h-3 rounded border border-text-secondary/50 shrink-0" />
              )}
              <span className={`truncate font-normal ${task.status === "selesai" ? "line-through opacity-50" : ""}`}>
                {task.title}
              </span>
            </div>
          ))
        ) : (
          <div className="text-xs text-text-secondary/60 italic py-1">Tidak ada task</div>
        )}
      </div>

      {/* Footer */}
      {tasks.length > 0 && (
        <div className="mt-2.5 text-right">
          <span className="text-[10px] text-text-secondary font-mono">
            Lihat semua ({taskCount}) &gt;
          </span>
        </div>
      )}
    </div>
  );
}

const nodeTypes = {
  rootNode: RootNode,
  featurePhaseNode: FeaturePhaseNode,
  subFeatureCardNode: SubFeatureCardNode,
  tasksCardNode: TasksCardNode,
};

// ============================================================
// Canvas Component
// ============================================================

interface RoadmapCanvasProps {
  features: RoadmapFeature[];
  selectedFeature: RoadmapFeature | null;
  setSelectedFeature: (feature: RoadmapFeature | null) => void;
  generateRoadmap: () => void;
  generating: boolean;
  isOwner: boolean;
}

function RoadmapCanvas({
  features,
  selectedFeature,
  setSelectedFeature,
  generateRoadmap,
  generating,
  isOwner,
}: RoadmapCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const { fitView } = useReactFlow();

  const buildGraph = (featuresList: RoadmapFeature[]) => {
    if (featuresList.length === 0) return;

    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];

    const rowSpacingY = 240;
    const N = featuresList.length;
    const totalHeight = (N - 1) * rowSpacingY;
    const rootY = totalHeight / 2;

    // 1. Root Node (Column 0: X = 40)
    newNodes.push({
      id: "root",
      type: "rootNode",
      data: { label: "Project Roadmap" },
      position: { x: 40, y: rootY },
    });

    // 2. Build rows for each Feature/Phase
    featuresList.forEach((feature, idx) => {
      const featureY = idx * rowSpacingY;

      const phaseNodeId = `feature-${feature.id}`;
      const subFeatureNodeId = `subfeature-${feature.id}`;
      const tasksNodeId = `tasks-${feature.id}`;

      // Column 1: Feature / Phase Node (X = 320)
      newNodes.push({
        id: phaseNodeId,
        type: "featurePhaseNode",
        data: {
          feature,
          isSelected: selectedFeature?.id === feature.id,
        },
        position: { x: 320, y: featureY },
      });

      // Column 2: Sub Fitur Card Node (X = 640)
      newNodes.push({
        id: subFeatureNodeId,
        type: "subFeatureCardNode",
        data: { feature },
        position: { x: 640, y: featureY },
      });

      // Column 3: Tasks Card Node (X = 960)
      newNodes.push({
        id: tasksNodeId,
        type: "tasksCardNode",
        data: { feature },
        position: { x: 960, y: featureY },
      });

      // Edge 1: Root -> Feature Phase Node
      newEdges.push({
        id: `edge-root-${phaseNodeId}`,
        source: "root",
        target: phaseNodeId,
        type: "smoothstep",
        style: { stroke: "var(--color-border-subtle, #64748b)", strokeWidth: 1.5, opacity: 0.8 },
      });

      // Edge 2: Feature Phase Node -> SubFeature Card Node (Dashed)
      newEdges.push({
        id: `edge-${phaseNodeId}-${subFeatureNodeId}`,
        source: phaseNodeId,
        target: subFeatureNodeId,
        type: "smoothstep",
        style: { stroke: "var(--color-border-subtle, #64748b)", strokeWidth: 1.5, strokeDasharray: "4 4", opacity: 0.8 },
      });

      // Edge 3: SubFeature Card Node -> Tasks Card Node (Dashed)
      newEdges.push({
        id: `edge-${subFeatureNodeId}-${tasksNodeId}`,
        source: subFeatureNodeId,
        target: tasksNodeId,
        type: "smoothstep",
        style: { stroke: "var(--color-border-subtle, #64748b)", strokeWidth: 1.5, strokeDasharray: "4 4", opacity: 0.8 },
      });
    });

    setNodes(newNodes);
    setEdges(newEdges);
  };

  useEffect(() => {
    buildGraph(features);
  }, [features]);

  // Sync selected feature changes
  useEffect(() => {
    setNodes((prevNodes) =>
      prevNodes.map((node) => {
        if (node.type === "featurePhaseNode") {
          return {
            ...node,
            data: {
              ...node.data,
              isSelected: (node.data as any).feature?.id === selectedFeature?.id,
            },
          };
        }
        return node;
      })
    );
  }, [selectedFeature, setNodes]);

  const onNodeClick = (_event: React.MouseEvent, node: Node) => {
    if ((node.type === "featurePhaseNode" || node.type === "subFeatureCardNode" || node.type === "tasksCardNode") && (node.data as any)?.feature) {
      setSelectedFeature((node.data as any).feature as RoadmapFeature);
    }
  };

  const nodeTypesMemo = useMemo(() => nodeTypes, []);

  return (
    <div className="flex-1 flex overflow-hidden relative">
      <style>{`
        .react-flow__controls {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--color-border-subtle) !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4) !important;
        }
        .react-flow__controls-button {
          background: var(--color-surface-container) !important;
          border-bottom: 1px solid var(--color-border-subtle) !important;
          color: var(--color-text-secondary) !important;
          fill: currentColor !important;
        }
        .react-flow__controls-button:last-child {
          border-bottom: none !important;
        }
        .react-flow__controls-button:hover {
          background: var(--color-surface-container-high) !important;
          color: var(--color-primary) !important;
        }
        .react-flow__controls-button svg {
          fill: currentColor !important;
        }
      `}</style>
      <div className="flex-1 h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypesMemo}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          minZoom={0.2}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
          className="bg-transparent"
        >
          <Background variant={BackgroundVariant.Dots} gap={24} size={1.5} className="!opacity-40 [&_circle]:fill-text-secondary" />
          <Controls showInteractive={false} className="!border-0 !shadow-none" />
        </ReactFlow>
      </div>

      {/* Floating Canvas Actions */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
        <button
          onClick={() => fitView({ duration: 300, padding: 0.15 })}
          className="flex items-center gap-2 px-3 py-1.5 text-xs text-text-secondary bg-surface-container border border-border-subtle rounded-lg hover:border-primary/30 hover:text-primary transition-all cursor-pointer shadow-md"
          title="Focus fit view"
        >
          <Maximize2 className="w-3 h-3" />
          Focus
        </button>
        {isOwner && (
          <button
            onClick={generateRoadmap}
            disabled={generating}
            className="flex items-center gap-2 px-3 py-1.5 text-xs text-text-secondary bg-surface-container border border-border-subtle rounded-lg hover:border-primary/30 hover:text-primary transition-all cursor-pointer disabled:opacity-50 shadow-md"
          >
            {generating ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
            {generating ? "Menyinkronkan..." : "Sync Roadmap & Tasks"}
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Main Tab Wrapper
// ============================================================

interface RoadmapTabProps {
  sessionId: string;
  roadmapStatus?: string | null;
  isOwner?: boolean;
}

export function RoadmapTab({ sessionId, roadmapStatus: initialStatus, isOwner = false }: RoadmapTabProps) {
  const [features, setFeatures] = useState<RoadmapFeature[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<RoadmapFeature | null>(null);
  const [status, setStatus] = useState<string | null>(initialStatus ?? null);

  const fetchFeatures = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch(`/api/prd/${sessionId}/roadmap`);
      if (res.ok) {
        const data = await res.json();
        // console.log(data, "<<< data features");

        const fetched: RoadmapFeature[] = data.features || [];
        setFeatures(fetched);
        if (fetched.length > 0) setStatus("ready");
      }
    } catch {
      // silently fail
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const generateRoadmap = async () => {
    setGenerating(true);
    setStatus("pending");
    try {
      const res = await fetch(`/api/prd/${sessionId}/roadmap`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        // console.log(data, "<<< data features");

        setFeatures(data.features || []);
        setStatus("ready");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      setGenerating(false);
    }
  };

  useEffect(() => {
    fetchFeatures();
  }, [sessionId]);

  useEffect(() => {
    if (status !== "pending" || features.length > 0) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/prd/${sessionId}/roadmap`);
        if (!res.ok) return;
        const data = await res.json();
        const fetched: RoadmapFeature[] = data.features || [];
        if (fetched.length > 0) {
          setFeatures(fetched);
          setStatus("ready");
          clearInterval(interval);
        }
        const sessionRes = await fetch(`/api/prd/${sessionId}`);
        if (sessionRes.ok) {
          const sessionData = await sessionRes.json();
          const s = sessionData.session?.roadmapStatus;
          if (s === "ready" || s === "failed") {
            setStatus(s);
            if (s === "ready" && fetched.length === 0) fetchFeatures(true);
            clearInterval(interval);
          }
        }
      } catch {
        // ignore polling errors
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [status, features.length, sessionId]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center gap-3 text-text-secondary">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Memuat roadmap...</span>
        </div>
      </div>
    );
  }

  if (status === "pending" && features.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center flex-col gap-5 px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Loader2 className="w-7 h-7 text-primary animate-spin" />
        </div>
        <div>
          <p className="text-base font-semibold text-on-surface mb-1">AI sedang menyusun roadmap...</p>
          <p className="text-sm text-text-secondary max-w-xs">
            Ini berjalan otomatis di background. Halaman akan update sendiri saat selesai.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span>Memproses...</span>
        </div>
      </div>
    );
  }

  if (status === "failed" && features.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center flex-col gap-5 px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <Layers className="w-7 h-7 text-red-400" />
        </div>
        <div>
          <p className="text-base font-semibold text-on-surface mb-1">Roadmap gagal dibuat</p>
          <p className="text-sm text-text-secondary max-w-xs">
            {isOwner
              ? "AI tidak berhasil memproses PRD ini. Coba generate ulang secara manual."
              : "Pemilik PRD belum berhasil membuat roadmap untuk proyek ini."}
          </p>
        </div>
        {isOwner && (
          <button
            onClick={generateRoadmap}
            disabled={generating}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-semibold text-sm hover:bg-primary-fixed transition-all disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            {generating ? "Membuat roadmap..." : "Generate Ulang"}
          </button>
        )}
      </div>
    );
  }

  if (features.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center flex-col gap-5 px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Layers className="w-7 h-7 text-primary" />
        </div>
        <div>
          <p className="text-base font-semibold text-on-surface mb-1">Roadmap belum tersedia</p>
          <p className="text-sm text-text-secondary max-w-xs">
            {isOwner
              ? "AI akan memecah core features dari PRD menjadi spesifikasi fitur dan task detail."
              : "Pemilik PRD belum membuat roadmap untuk proyek ini."}
          </p>
        </div>
        {isOwner && (
          <button
            onClick={generateRoadmap}
            disabled={generating}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-semibold text-sm hover:bg-primary-fixed transition-all disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
          >
            {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            {generating ? "Membuat roadmap..." : "Generate Roadmap"}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 flex overflow-hidden relative">
      <ReactFlowProvider>
        <RoadmapCanvas
          features={features}
          selectedFeature={selectedFeature}
          setSelectedFeature={setSelectedFeature}
          generateRoadmap={generateRoadmap}
          generating={generating}
          isOwner={isOwner}
        />
      </ReactFlowProvider>

      {/* Feature Detail Panel */}
      {selectedFeature && (
        <FeatureDetailPanel
          feature={selectedFeature}
          onClose={() => setSelectedFeature(null)}
        />
      )}
    </div>
  );
}
