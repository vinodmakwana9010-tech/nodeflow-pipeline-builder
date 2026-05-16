import React, { useState } from 'react';
import { useReactFlow } from '@xyflow/react';
import { toast } from 'react-toastify'; // Assuming you install a toast library like react-toastify
// Don't forget to import the CSS for react-toastify in your main app entry point
import { Send, Loader2 } from 'lucide-react';

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const nodes = getNodes();
    const edges = getEdges();

    try {
      // NOTE: Updated to FastAPI endpoint as requested. 
      // In this specialized AI Studio environment, the Python backend cannot run live, 
      // so this will fail in preview. Use '/pipelines/parse' to use the integrated Node.js backend.
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();
      
      if (response.ok) {
        alert(
          `Pipeline Statistics:\n\n` +
          `- Nodes: ${data.num_nodes}\n` +
          `- Edges: ${data.num_edges}\n` +
          `- Valid DAG: ${data.is_dag ? 'Yes ✅' : 'No ❌ (Cycle Detected)'}`
        );
      } else {
        alert(`Error: ${data.error || 'Failed to parse pipeline'}`);
      }
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Failed to connect to the backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSubmit}
      disabled={loading}
      className="absolute bottom-6 right-6 z-50 flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-400 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all outline-none"
    >
      {loading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Send className="w-5 h-5" />
      )}
      {loading ? 'Processing...' : 'Submit Pipeline'}
    </button>
  );
};
