import { useState, useRef, useLayoutEffect, useMemo } from 'react';
import { BaseNode } from '../../components/BaseNode';
import { useStore } from '../../store/pipeline.store';
import { TEXT_NODE_MIN_WIDTH, TEXT_NODE_MIN_HEIGHT, NODE_TYPE } from '../../constants/nodes.constants';
import { NODE_ICON_BY_TYPE } from '../registry';

const VARIABLE_PATTERN = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
const CHROME_HEIGHT = 56; // header bar + body padding the textarea sits inside

export const TextNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const mirrorRef = useRef(null);
  const [size, setSize] = useState({ width: TEXT_NODE_MIN_WIDTH, height: TEXT_NODE_MIN_HEIGHT });

  const inputs = useMemo(() => {
    const matches = [...text.matchAll(VARIABLE_PATTERN)];
    const variableNames = [...new Set(matches.map((match) => match[1]))];
    return variableNames.map((name) => ({ id: name, label: name }));
  }, [text]);

  useLayoutEffect(() => {
    mirrorRef.current.textContent = text || ' ';
    const mirrorWidth = mirrorRef.current.offsetWidth + 32;

    textareaRef.current.style.height = 'auto';
    const contentHeight = textareaRef.current.scrollHeight;

    setSize({
      width: Math.max(TEXT_NODE_MIN_WIDTH, mirrorWidth),
      height: Math.max(TEXT_NODE_MIN_HEIGHT, contentHeight + CHROME_HEIGHT),
    });
  }, [text]);

  const handleTextChange = (e) => {
    setText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Text"
      icon={NODE_ICON_BY_TYPE[NODE_TYPE.TEXT]}
      selected={selected}
      inputs={inputs}
      width={size.width}
      height={size.height}
    >
      <span ref={mirrorRef} className="absolute invisible whitespace-pre text-xs font-sans -top-[9999px] -left-[9999px]" aria-hidden="true" />
      <textarea
        ref={textareaRef}
        className="node-textarea w-full min-h-[24px] overflow-hidden box-border"
        value={text}
        onChange={handleTextChange}
        rows={1}
      />
    </BaseNode>
  );
};
