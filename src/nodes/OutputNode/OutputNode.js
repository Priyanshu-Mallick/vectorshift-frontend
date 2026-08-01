import { useState } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

export const OutputNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'outputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
    updateNodeField(id, 'outputType', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Output"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.OUTPUT]}
      selected={selected}
      inputs={[{ id: 'value', label: 'value' }]}
    >
      <label className="node-field">
        <span className="node-field-label">Name</span>
        <input className="node-input" type="text" value={currName} onChange={handleNameChange} />
      </label>
      <label className="node-field">
        <span className="node-field-label">Type</span>
        <select className="node-select" value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
