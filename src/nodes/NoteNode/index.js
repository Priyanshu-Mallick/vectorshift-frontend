import { useState } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { NODE_ICON_BY_TYPE } from '../registry';
import { NODE_TYPE } from '../../constants/nodes.constants';

export const NoteNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [note, setNote] = useState(data?.note || '');

  const handleChange = (e) => {
    setNote(e.target.value);
    updateNodeField(id, 'note', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Note"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.NOTE]}
      selected={selected}
      className="!bg-[#3a3520] !border-[#6b6135] [&>div:first-of-type]:!bg-[#4a4326] [&_.shrink-0]:!text-[#e0c65c]"
    >
      <textarea
        className="node-textarea !bg-[#2a2717] !border-[#504827] focus:!border-[#e0c65c]"
        rows={3}
        placeholder="Add a note..."
        value={note}
        onChange={handleChange}
      />
    </BaseNode>
  );
};
