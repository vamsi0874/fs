// // textNode.js

// import { useState } from 'react';
// import { Handle, Position } from 'reactflow';

// export const TextNode = ({ id, data }) => {
//   const [currText, setCurrText] = useState(data?.text || '{{input}}');

//   const handleTextChange = (e) => {
//     setCurrText(e.target.value);
//   };

//   return (
//     <div style={{width: 200, height: 80, border: '1px solid black'}}>
//       <div>
//         <span>Text</span>
//       </div>
//       <div>
//         <label>
//           Text:
//           <input 
//             type="text" 
//             value={currText} 
//             onChange={handleTextChange} 
//           />
//         </label>
//       </div>
//       <Handle
//         type="source"
//         position={Position.Right}
//         id={`${id}-output`}
//       />
//     </div>
//   );
// }

// ----ai----//

// import { useState } from 'react';
// import { BaseNode } from './BaseNode';

// export const TextNode = ({ id, data }) => {
//   const [currText, setCurrText] = useState(
//     data?.text || '{{input}}'
//   );

//   return (
//     <BaseNode
//       title="Text"
//       outputs={[
//         { id: `${id}-output` }
//       ]}
//     >
//       <label>
//         Text:
//         <input
//           type="text"
//           value={currText}
//           onChange={(e) => setCurrText(e.target.value)}
//         />
//       </label>
//     </BaseNode>
//   );
// };

import { useEffect, useRef, useState } from 'react';
import { BaseNode } from './BaseNode';

const VARIABLE_REGEX = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  /* ----------------------------
     Auto resize textarea
  ----------------------------- */
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [text]);

  /* ----------------------------
     Extract variables from text
  ----------------------------- */
  useEffect(() => {
    const foundVars = new Set();
    let match;

    while ((match = VARIABLE_REGEX.exec(text)) !== null) {
      foundVars.add(match[1]);
    }

    setVariables([...foundVars]);
  }, [text]);

  /* ----------------------------
     Create input handles
  ----------------------------- */
  const inputHandles = variables.map((variable) => ({
    id: `${id}-${variable}`
  }));

  return (
    <BaseNode
      title="Text"
      inputs={inputHandles}
      outputs={[
        { id: `${id}-output` }
      ]}
    >
      <label style={{ display: 'block' }}>
        Text:
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: '100%',
            resize: 'none',
            overflow: 'hidden'
          }}
        />
      </label>
    </BaseNode>
  );
};
