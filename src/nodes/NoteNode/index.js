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
      className="!bg-[#282218] !border-[#4c3f2a] [&>div:first-of-type]:!bg-[#362e1f] [&_.shrink-0]:!text-[#c89446]"
    >
      <textarea
        className="node-textarea !bg-[#1c1811] !border-[#3d3322] focus:!border-[#c89446]"
        rows={3}
        placeholder="Add a note..."
        value={note}
        onChange={handleChange}
      />
    </BaseNode>
  );
};
