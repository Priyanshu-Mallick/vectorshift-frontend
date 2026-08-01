import { useState } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

const OPERATORS = ['+', '-', '×', '÷', '%'];

export const MathNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [operator, setOperator] = useState(data?.operator || '+');

  const handleChange = (e) => {
    setOperator(e.target.value);
    updateNodeField(id, 'operator', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Math"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.MATH]}
      selected={selected}
      inputs={[{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }]}
      outputs={[{ id: 'result', label: 'result' }]}
    >
      <label className="node-field">
        <span className="node-field-label">Operator</span>
        <select className="node-select" value={operator} onChange={handleChange}>
          {OPERATORS.map((op) => (
            <option key={op} value={op}>
              {op}
            </option>
          ))}
        </select>
      </label>
    </BaseNode>
  );
};
