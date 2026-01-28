// src/components/GraphView.jsx
import React, { useEffect, useRef } from 'react';
import { Network, DataSet } from 'vis-network/standalone';
import client from '../api/client';

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function triggerWaterFloat(network) {
  if (!network) return;

  network.setOptions({
    physics: {
      enabled: true,
      solver: 'forceAtlas2Based',
      forceAtlas2Based: {
        gravitationalConstant: -20,
        springLength: 120,
        springConstant: 0.02,
        damping: 0.9,
      },
    },
  });

  setTimeout(() => {
    network.setOptions({ physics: { enabled: false } });
  }, 1200);
}

const GraphView = ({ onSelectNode, refreshTrigger, themeKey }) => {
  const containerRef = useRef(null);
  const networkRef = useRef(null);
  const nodesDatasetRef = useRef(new DataSet());
  const edgesDatasetRef = useRef(new DataSet());

  const updateGraph = async () => {
    const res = await client.get('/graph');
    const { nodes = [], edges = [] } = res.data || {};

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim();
    const text = styles.getPropertyValue('--text-main').trim();
    const bg = styles.getPropertyValue('--bg-main').trim();

    if (networkRef.current) {
      networkRef.current.canvas.frame.canvas.style.backgroundColor = bg;
    }

    const newNodes = nodes.map((n) => ({
      id: n.id,
      label: n.title,
      size: 7,
      color: { background: accent, border: accent },
      font: { color: text },
    }));

    const newEdges = edges.map((e) => ({
      id: `${e.from_note_id}-${e.to_note_id}`,
      from: e.from_note_id,
      to: e.to_note_id,
      color: { color: hexToRgba(accent, 0.25) },
      width: 1.5,
    }));

    const newNodeIds = new Set(newNodes.map((n) => n.id));
    const newEdgeIds = new Set(newEdges.map((e) => e.id));

    nodesDatasetRef.current.getIds().forEach((id) => {
      if (!newNodeIds.has(id)) nodesDatasetRef.current.remove(id);
    });

    edgesDatasetRef.current.getIds().forEach((id) => {
      if (!newEdgeIds.has(id)) edgesDatasetRef.current.remove(id);
    });

    nodesDatasetRef.current.update(newNodes);
    edgesDatasetRef.current.update(newEdges);

    triggerWaterFloat(networkRef.current);
  };

  useEffect(() => {
    if (!networkRef.current) {
      const options = {
        physics: {
          enabled: true,
          solver: 'forceAtlas2Based',
          forceAtlas2Based: {
            gravitationalConstant: -100,
            springLength: 180,
            springConstant: 0.015,
            avoidOverlap: 1,
          },
        },
        interaction: {
          hover: true,
          dragNodes: true,
          dragView: true,
          zoomView: true,
        },
        nodes: {
          shape: 'dot',
          borderWidth: 1,
          mass: 2,
        },
        edges: {
          smooth: false,
        },
      };

      networkRef.current = new Network(
        containerRef.current,
        {
          nodes: nodesDatasetRef.current,
          edges: edgesDatasetRef.current,
        },
        options
      );

      networkRef.current.on('click', (params) => {
        if (params.nodes.length > 0) onSelectNode(params.nodes[0]);
      });

      networkRef.current.stabilize(300);

      networkRef.current.canvas.frame.canvas.style.backgroundColor =
        getComputedStyle(document.documentElement)
          .getPropertyValue('--bg-main')
          .trim();
    }
  }, [onSelectNode]);

  useEffect(() => {
    updateGraph();
  }, [refreshTrigger]);

  useEffect(() => {
    if (!networkRef.current) return;

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim();
    const text = styles.getPropertyValue('--text-main').trim();
    const bg = styles.getPropertyValue('--bg-main').trim();

    nodesDatasetRef.current.forEach((node) => {
      nodesDatasetRef.current.update({
        id: node.id,
        color: { background: accent, border: accent },
        font: { color: text },
      });
    });

    edgesDatasetRef.current.forEach((edge) => {
      edgesDatasetRef.current.update({
        id: edge.id,
        color: { color: accent, opacity: 0.25 },
      });
    });

    networkRef.current.canvas.frame.canvas.style.backgroundColor = bg;
    networkRef.current.redraw();
  }, [themeKey]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
};

export default GraphView;
