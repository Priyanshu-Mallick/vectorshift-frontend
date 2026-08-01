const rawUrl = process.env.REACT_APP_API_URL || 'https://vectorshift-backend-53hf.onrender.com';
const BASE_URL = rawUrl.replace(/\/$/, '');

export async function parsePipeline(nodes, edges) {
  const response = await fetch(`${BASE_URL}/pipelines/parse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Failed to parse pipeline');
  }

  return response.json();
}
