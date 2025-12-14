import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children
}) => {
  return (
    <div
      style={{
        width: 200,
        minHeight: 80,
        border: '1px solid black',
        borderRadius: 6,
        padding: 8,
        background: '#fff',
        position: 'relative'
      }}
    >
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}
        />
      ))}

      {/* Title */}
      <div style={{ fontWeight: 'bold', marginBottom: 4 }}>
        {title}
      </div>

      {/* Content */}
      <div>{children}</div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: `${((index + 1) * 100) / (outputs.length + 1)}%` }}
        />
      ))}
    </div>
  );
};
