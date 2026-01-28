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
    network.setOptions({
      physics: {
        enabled: false,
      },
    });
  }, 1200);
}

const GraphView = ({ onSelectNode, refreshTrigger }) => {
  const containerRef = useRef(null);
  const networkRef = useRef(null);
  const nodesRef = useRef(new DataSet());
  const edgesRef = useRef(new DataSet());
  const initializedRef = useRef(false);

  const fetchGraphAndUpdateDatasets = async () => {
    try {
      const res = await client.get('/graph');
      const { nodes = [], edges = [] } = res.data || {};

      const connectionCount = {};
      edges.forEach((e) => {
        connectionCount[e.from_note_id] =
          (connectionCount[e.from_note_id] || 0) + 1;
        connectionCount[e.to_note_id] =
          (connectionCount[e.to_note_id] || 0) + 1;
      });

      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue('--accent').trim();
      const textMain = styles.getPropertyValue('--text-main').trim();
      const bgMain = styles.getPropertyValue('--bg-main').trim();

      containerRef.current.style.background = bgMain;

      const newNodes = nodes.map((n) => ({
        id: n.id,
        label: n.title,
        shape: 'dot',
        size: 10 + (connectionCount[n.id] || 0) * 2,
        color: { background: accent, border: accent },
        font: { color: textMain },
      }));

      const edgeColor = hexToRgba(accent, 0.25);

      const newEdges = edges.map((e) => ({
        id: `${e.from_note_id}-${e.to_note_id}`,
        from: e.from_note_id,
        to: e.to_note_id,
        color: { color: edgeColor },
        smooth: true,
        width: 1.5,
      }));

      const newNodeIds = newNodes.map((n) => n.id);
      const newEdgeIds = newEdges.map((e) => e.id);

      nodesRef.current.update(newNodes);
      edgesRef.current.update(newEdges);

      nodesRef.current.getIds().forEach((id) => {
        if (!newNodeIds.includes(id)) nodesRef.current.remove(id);
      });

      edgesRef.current.getIds().forEach((id) => {
        if (!newEdgeIds.includes(id)) edgesRef.current.remove(id);
      });

      triggerWaterFloat(networkRef.current);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!networkRef.current) {
      const options = {
        physics: {
          enabled: false,
        },
        interaction: {
          hover: true,
          dragNodes: true,
          dragView: true,
          zoomView: true,
        },
        nodes: {
          shape: 'dot',
          shadow: true,
          shadowColor: 'rgba(0,0,0,0.4)',
          font: { size: 14 },
        },
        edges: {
          smooth: true,
          width: 1.5,
        },
      };

      networkRef.current = new Network(
        containerRef.current,
        { nodes: nodesRef.current, edges: edgesRef.current },
        options
      );

      networkRef.current.on('click', (params) => {
        if (params.nodes.length > 0) {
          onSelectNode(params.nodes[0]);
        }
      });

      if (!initializedRef.current) {
        networkRef.current.fit({
          animation: {
            duration: 600,
            easingFunction: 'easeInOutQuad',
          },
        });

        networkRef.current.setOptions({
          physics: { enabled: false },
        });

        initializedRef.current = true;
      }
    }
  }, [onSelectNode]);

  useEffect(() => {
    fetchGraphAndUpdateDatasets();
  }, [refreshTrigger]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
};

export default GraphView;
