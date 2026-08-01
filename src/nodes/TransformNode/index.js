import { useState } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

export const TransformNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [expression, setExpression] = useState(data?.expression || 'input');

  const handleChange = (e) => {
    setExpression(e.target.value);
    updateNodeField(id, 'expression', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.TRANSFORM]}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    >
      <label className="node-field">
        <span className="node-field-label">Expression</span>
        <input className="node-input" type="text" value={expression} onChange={handleChange} />
      </label>
      <span className="node-text-readonly">returns output</span>
    </BaseNode>
  );
};
