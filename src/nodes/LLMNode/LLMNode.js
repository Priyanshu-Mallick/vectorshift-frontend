import { BaseNode } from '../../components/BaseNode';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

export const LLMNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    title="LLM"
    icon={NODE_ICON_BY_TYPE[NODE_TYPE.LLM]}
    selected={selected}
    inputs={[{ id: 'system', label: 'system' }, { id: 'prompt', label: 'prompt' }]}
    outputs={[{ id: 'response', label: 'response' }]}
  >
    <span>This is a LLM.</span>
  </BaseNode>
);
