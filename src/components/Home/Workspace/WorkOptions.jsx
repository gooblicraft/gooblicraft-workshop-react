import { useState } from 'react';
import PackGenerator from './PackGenerator';
import BlockCreator from './BlockCreator';
import { icon } from './icons';
import './workspace.css';

const WorkOptions = () => {
  const [tool, setTool] = useState('block');

  // Both tools stay loaded, so switching keeps your form and block queue.
  return (
    <>
      <div hidden={tool !== 'block'}>
        <BlockCreator onSwitch={() => setTool('pack')} />
      </div>
      <div hidden={tool !== 'pack'}>
        <div className="bc bc_switchbar redstone">
          <button type="button" className="bc_btn bc_switch" onClick={() => setTool('block')}>
            <img src={icon('table')} alt="" />
            Block Creator
          </button>
        </div>
        <PackGenerator />
      </div>
    </>
  );
};

export default WorkOptions;
