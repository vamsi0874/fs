import { BaseNode } from './BaseNode';

export const JSONNode = ({ id }) => {
  return (
    <BaseNode
      title="JSON"
      inputs={[
        { id: `${id}-input` }
      ]}
      outputs={[
        { id: `${id}-parsed` }
      ]}
    >
      <span>Parse JSON data</span>
    </BaseNode>
  );
};
