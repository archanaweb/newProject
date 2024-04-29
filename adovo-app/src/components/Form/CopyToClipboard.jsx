import React, { useState } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';

function CopyToClip(props) {
  const [clipState, setClipState] = useState(false);

  const onCopy = () => {
    setClipState(true);
    setTimeout(() => {
      setClipState(false);
    }, 2000);
  };
  return (
    <>
      <CopyToClipboard text={props.text} onCopy={onCopy}>
        <button className="float-right border-0">
          {!clipState && <span>📋</span>}
          {clipState && <span>✅</span>}
        </button>
      </CopyToClipboard>
    </>
  );
}

export default CopyToClip;
