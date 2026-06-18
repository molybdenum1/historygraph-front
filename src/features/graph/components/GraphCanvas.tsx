"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  Edge,
  MiniMap,
  Node,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useMemo, useState } from "react";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { EntityType } from "@/features/entities/types/entity";
import { getApiErrorMessage } from "@/lib/api/client";
import { useGraph } from "../hooks/useGraph";
import { GraphFilterState, GraphNodeDto } from "../types/graph";
import {
  defaultGraphFilters,
  GraphFilters,
} from "./GraphFilters";
import {
  HistoryGraphNode,
  HistoryGraphNodeData,
} from "./HistoryGraphNode";
import { NodeDetailsPanel } from "./NodeDetailsPanel";

type HistoryGraphNodeType = Node<HistoryGraphNodeData, "historyGraphNode">;

const nodeTypes = {
  historyGraphNode: HistoryGraphNode,
};

const nodeColorByType: Record<EntityType, string> = {
  event: "#bfdbfe",
  person: "#ddd6fe",
  place: "#99f6e4",
  state: "#cbd5e1",
  concept: "#fed7aa",
};

function buildNodePosition(index: number) {
  const columns = 4;
  const column = index % columns;
  const row = Math.floor(index / columns);

  return {
    x: column * 260,
    y: row * 150 + (column % 2) * 42,
  };
}

function toReactFlowNodes(
  nodes: GraphNodeDto[],
): HistoryGraphNodeType[] {
  return nodes.map((node, index) => ({
    id: node.id,
    type: "historyGraphNode",
    position: buildNodePosition(index),
    data: {
      label: node.label,
      type: node.type,
    },
  }));
}

export function GraphCanvas() {
  const { data, error, isError, isLoading } = useGraph();
  const [filters, setFilters] =
    useState<GraphFilterState>(defaultGraphFilters);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const visibleNodeIds = useMemo(() => {
    return new Set(
      data?.nodes
        .filter((node) => filters[node.type])
        .map((node) => node.id) ?? [],
    );
  }, [data?.nodes, filters]);

  const computedNodes = useMemo<HistoryGraphNodeType[]>(() => {
    return toReactFlowNodes(
      data?.nodes.filter((node) => visibleNodeIds.has(node.id)) ?? [],
    );
  }, [data?.nodes, visibleNodeIds]);

  const computedEdges = useMemo<Edge[]>(() => {
    return (
      data?.edges
        .filter(
          (edge) =>
            visibleNodeIds.has(edge.source) && visibleNodeIds.has(edge.target),
        )
        .map((edge) => ({
          id: `${edge.source}-${edge.relationType}-${edge.target}`,
          source: edge.source,
          target: edge.target,
          label: edge.relationType,
          type: "smoothstep",
          animated: false,
          style: { stroke: "#64748b", strokeWidth: 1.5 },
          labelStyle: {
            fill: "#334155",
            fontSize: 12,
            fontWeight: 600,
          },
          labelBgStyle: {
            fill: "#ffffff",
            fillOpacity: 0.92,
          },
          labelBgPadding: [6, 4],
          labelBgBorderRadius: 4,
        })) ?? []
    );
  }, [data?.edges, visibleNodeIds]);

  const [nodes, setNodes, onNodesChange] =
    useNodesState<HistoryGraphNodeType>(computedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(computedEdges);

  useEffect(() => {
    setNodes(computedNodes);
    setEdges(computedEdges);
  }, [computedEdges, computedNodes, setEdges, setNodes]);

  useEffect(() => {
    if (selectedNodeId && !visibleNodeIds.has(selectedNodeId)) {
      setSelectedNodeId(null);
    }
  }, [selectedNodeId, visibleNodeIds]);

  if (isLoading) {
    return <LoadingState label="Loading graph" />;
  }

  if (isError) {
    return <ErrorState message={getApiErrorMessage(error)} />;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section className="space-y-4">
        <GraphFilters filters={filters} onChange={setFilters} />
        <div className="h-[640px] overflow-hidden rounded-md border border-line bg-white shadow-soft">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.2}
            maxZoom={2}
          >
            <Background
              color="#cbd5e1"
              gap={24}
              size={1}
              variant={BackgroundVariant.Dots}
            />
            <Controls showInteractive={false} />
            <MiniMap
              nodeColor={(node) =>
                nodeColorByType[
                  (node.data as unknown as HistoryGraphNodeData).type
                ] ?? "#e2e8f0"
              }
              pannable
              zoomable
            />
          </ReactFlow>
        </div>
      </section>
      <NodeDetailsPanel
        entityId={selectedNodeId}
        onClose={() => setSelectedNodeId(null)}
      />
    </div>
  );
}
