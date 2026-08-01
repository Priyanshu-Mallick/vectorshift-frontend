import { useState } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

export const FilterNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || '');

  const handleChange = (e) => {
    setCondition(e.target.value);
    updateNodeField(id, 'condition', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.FILTER]}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'matched', label: 'matched' }, { id: 'unmatched', label: 'unmatched' }]}
    >
      <label className="node-field">
        <span className="node-field-label">Condition</span>
        <input className="node-input" type="text" value={condition} onChange={handleChange} />
      </label>
    </BaseNode>
  );
};
