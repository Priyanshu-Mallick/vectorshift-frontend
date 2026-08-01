import { useState } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

export const ApiRequestNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [method, setMethod] = useState(data?.method || 'GET');
  const [url, setUrl] = useState(data?.url || '');
  const [authToken, setAuthToken] = useState(data?.authToken || '');

  const handleChange = (field, setter) => (e) => {
    setter(e.target.value);
    updateNodeField(id, field, e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.API_REQUEST]}
      selected={selected}
      inputs={[{ id: 'url', label: 'url' }, { id: 'headers', label: 'headers' }]}
      outputs={[{ id: 'response', label: 'response' }, { id: 'error', label: 'error' }]}
    >
      <label className="node-field">
        <span className="node-field-label">Method</span>
        <select className="node-select" value={method} onChange={handleChange('method', setMethod)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
        </select>
      </label>
      <label className="node-field">
        <span className="node-field-label">URL</span>
        <input className="node-input" type="text" value={url} onChange={handleChange('url', setUrl)} />
      </label>
      <label className="node-field">
        <span className="node-field-label">Auth Token</span>
        <input
          className="node-input"
          type="text"
          value={authToken}
          onChange={handleChange('authToken', setAuthToken)}
        />
      </label>
    </BaseNode>
  );
};
