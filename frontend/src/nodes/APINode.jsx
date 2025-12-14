import { BaseNode } from './BaseNode';

export const APINode = ({ id }) => {
  return (
    <BaseNode
      title="API Request"
      inputs={[
        { id: `${id}-request` }
      ]}
      outputs={[
        { id: `${id}-response` }
      ]}
    >
      <span>Call external API</span>
    </BaseNode>
  );
};
