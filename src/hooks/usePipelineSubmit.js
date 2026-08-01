import { useState, useCallback } from 'react';
import { shallow } from 'zustand/shallow';
import { useStore } from '../store/pipeline.store';
import { parsePipeline } from '../api/pipeline.api';

export const usePipelineSubmit = () => {
  const { nodes, edges } = useStore((state) => ({ nodes: state.nodes, edges: state.edges }), shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const submit = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await parsePipeline(nodes, edges);
      setResult(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [nodes, edges]);

  const clearResult = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { submit, loading, result, error, clearResult };
};
