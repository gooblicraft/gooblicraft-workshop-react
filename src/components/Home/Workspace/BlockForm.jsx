import { useState } from 'react';
import ModelPickerModal from './ModelPickerModal';
import TexturePickerModal from './TexturePickerModal';
import { icon } from './icons';
import './workspace.css';
import PickerField from './PickerField';
import ManifestModal from './ManifestModal';
import { formatBlockJson } from './blocks/shared';
import { useTextures } from '../../../hooks/TextureContext';

const BlockForm = ({ type, initialData, onAddBlock, onFormChange }) => {
  const has = (field) => type.fields.includes(field);
  const { textures: availableTextures } = useTextures();

  const [blockData, setBlockData] = useState(initialData || {
    blockId: '',
    blockName: '',
    blockGroupMenu: type.category,
    blockGroup: type.defaults.blockGroup === 'slab' ? 'slab' : '',
    blockDisplayName: '',
    blockGeometry: '',
    blockTexture: '',
    blockRender: 'opaque',
    materialInstances: [],
    collisionBox: '',
    selectionBox: ''
  });

  const [showPreview, setShowPreview] = useState(false);
  const [isTextureModalOpen, setIsTextureModalOpen] = useState(false);
  const [isModelModalOpen, setIsModelModalOpen] = useState(false);
  const [activeTextureTarget, setActiveTextureTarget] = useState('default');

  const handleUpdate = (field, value) => {
    setBlockData((prev) => ({
      ...prev,
      [field]: value
    }));
    
    if (onFormChange) {
      onFormChange();
    }
  };

  const handleAddMaterialInstance = () => {
    if (blockData.materialInstances.length >= 10) {
      alert("Maaari lamang magdagdag ng hanggang 10 karagdagang material instances.");
      return;
    }
    const newInstances = [
      ...blockData.materialInstances,
      { materialName: '', texture: '', renderMethod: 'opaque' }
    ];
    handleUpdate('materialInstances', newInstances);
  };

  const handleUpdateMaterialInstance = (index, field, value) => {
    const updated = blockData.materialInstances.map((inst, i) =>
      i === index ? { ...inst, [field]: value } : inst
    );
    handleUpdate('materialInstances', updated);
  };

  const handleRemoveMaterialInstance = (index) => {
    const updated = blockData.materialInstances.filter((_, i) => i !== index);
    handleUpdate('materialInstances', updated);
  };

  const getFormattedJsonString = () => formatBlockJson(type, blockData);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getFormattedJsonString());
    alert("Block JSON copied to clipboard!");
  };

  const handleAddToQueue = () => {
    if (!blockData.blockName || blockData.blockName.trim() === '') {
      alert("Please enter an Identifier Name for the block before adding to queue.");
      return;
    }

    if (onAddBlock) {
      onAddBlock({
        ...blockData,
        blockName: blockData.blockName.trim(),
        fileName: `${blockData.blockName.trim()}.json`,
        jsonContent: getFormattedJsonString()
      });
    }
  };


  const selectedTexObj = availableTextures.find(t => {
    const clean = t.name.replace(/\.[^/.]+$/, "").trim().toLowerCase();
    const target = (blockData.blockTexture || "").trim().toLowerCase();
    return clean === target;
  });

  return (
    <>
      <div className="bc bc_form">
        
        {/* HERO SECTION */}
        <div className="bc_hero">
          <img src={icon('table')} alt="" />
          <div>
            <p className="bc_eyebrow">WORKSPACE</p>
            <h2>{type.title}</h2>
          </div>
          <img className="bc_hero_grid" src={icon('grid')} alt="" />
        </div>

        {/* MAIN CONTAINER */}
        <div>
          
          <div>
            <section className="bc_panel">
              
              {/* ROW 1 */}
              <div className="bc_row">
                <label className="bc_label">
                  <span>Block Identifier:</span>
                  <input 
                    type='text' 
                    className="bc_input" 
                    value={blockData.blockId} 
                    onChange={(e) => {
                        const formattedValue = e.target.value.replace(/\s+/g, '_'); 
                        handleUpdate('blockId', formattedValue);
                    }} 
                    placeholder="my_addon" 
                  />               
                </label>

                <label className="bc_label">
                  <span>Identifier Name:</span>
                  <input 
                    type='text' 
                    className="bc_input" 
                    value={blockData.blockName} 
                    onChange={(e) => {
                        const formattedValue = e.target.value.replace(/\s+/g, '_'); 
                        handleUpdate('blockName', formattedValue);
                    }} 
                    placeholder={type.defaults.blockName} 
                  />               
                </label>

                <label className="bc_label">
                  <span>Display Name:</span>
                  <input type='text' className="bc_input" value={blockData.blockDisplayName} onChange={(e) => handleUpdate('blockDisplayName', e.target.value)} placeholder="Custom Block" />
                </label>
              </div>

              {/* ROW 2: Category Menu, Category Group, Block Model */}
              <div className="bc_row">
                {has('category') && (
<label className="bc_label">
                  <span>Category Menu:</span>
                  <select className="bc_input" value={blockData.blockGroupMenu} onChange={(e) => handleUpdate('blockGroupMenu', e.target.value)}>
                    <option value="construction">Construction</option>
                    <option value="equipment">Equipment</option>
                    <option value="items">Items</option>
                    <option value="nature">Nature</option>
                  </select>
                </label>
)}

                {has('group') && (
<label className="bc_label">
                  <span>Category Group:</span>
                  <input type='text' className="bc_input" value={blockData.blockGroup} onChange={(e) => handleUpdate('blockGroup', e.target.value)} placeholder="custom_block_group" />
                </label>
)}

                {has('model') && (
<PickerField
                  label="Block Model:"
                  value={blockData.blockGeometry}
                  placeholder="Choose a model"
                  onOpen={() => setIsModelModalOpen(true)}
                  onClear={() => handleUpdate('blockGeometry', '')}
                />
)}
              </div>

              {/* MATERIAL INSTANCES SECTION */}
              <div className="bc_box">
                <div className="bc_head">
                  <h3>Material Instances (Textures & Renders)</h3>
                  <button 
                    className="bc_btn bc_green"
                    onClick={handleAddMaterialInstance}
                  >
                    <img src={icon('add')} alt="" />+ Add Material ({blockData.materialInstances.length}/10)
                  </button>
                </div>

                {blockData.materialInstances.map((inst, index) => {
                  const customTexObj = availableTextures.find(t => {
                    const clean = t.name.replace(/\.[^/.]+$/, "").trim().toLowerCase();
                    const target = (inst.texture || "").trim().toLowerCase();
                    return clean === target;
                  });

                  return (
                    <div className="bc_material" key={index}>
                      <label>
                        <span>Material Name:</span>
                        <input 
                          type="text" 
                          className="bc_input" 
                          value={inst.materialName} 
                          onChange={(e) => handleUpdateMaterialInstance(index, 'materialName', e.target.value)} 
                          placeholder="material_name"
                        />
                      </label>

                      <PickerField
                        label="Texture:" emblem="painting"
                        value={inst.texture}
                        placeholder="Choose a texture"
                        preview={customTexObj?.url}
                        onOpen={() => { setActiveTextureTarget(index); setIsTextureModalOpen(true); }}
                        onClear={() => handleUpdateMaterialInstance(index, 'texture', '')}
                      />

                      <label>
                        <span>Render Method:</span>
                        <select 
                          className="bc_input" 
                          value={inst.renderMethod} 
                          onChange={(e) => handleUpdateMaterialInstance(index, 'renderMethod', e.target.value)}
                        >
                          <option value="opaque">Opaque</option>
                          <option value="alpha_test">Alpha Test</option>
                          <option value="blend">Blend</option>
                          <option value="alpha_test_single_sided">Alpha Single Sided</option>
                        </select>
                      </label>

                      <button 
                        className="bc_btn bc_red"
                          onClick={() => handleRemoveMaterialInstance(index)}
                        title="Remove Material"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}

                {/* DEFAULT WILD (*) TEXTURE ROW */}
                <div className="bc_default">
                  <div className="bc_star">
                    * (Default All)
                  </div>

                  <PickerField
                    label="Default Texture:" emblem="painting"
                    value={blockData.blockTexture}
                    placeholder="Choose a texture"
                    preview={selectedTexObj?.url}
                    onOpen={() => { setActiveTextureTarget('default'); setIsTextureModalOpen(true); }}
                    onClear={() => handleUpdate('blockTexture', '')}
                  />

                  <label>
                    <span>Default Render:</span>
                    <select className="bc_input" value={blockData.blockRender} onChange={(e) => handleUpdate('blockRender', e.target.value)}>
                      <option value="opaque">Opaque</option>
                      <option value="alpha_test">Alpha Test</option>
                      <option value="blend">Blend</option>
                      <option value="alpha_test_single_sided">Alpha Single Sided</option>
                    </select>
                  </label>
                </div>
              </div>

              {has('selection') && (

              <div className="bc_box bc_hitboxes">
                <h3>{has('collision') ? 'Custom Hitboxes' : 'Custom Selection Box'}</h3>
                <p>Drop or paste your Blockbench JSON array here.</p>
                
                <div className="bc_boxes">
                  {has('collision') && (
<label className="bc_label">
                    <span>Collision Box:</span>
                    <textarea 
                      className="bc_input" 
                      rows={5} 
                      value={blockData.collisionBox}
                      onChange={(e) => handleUpdate('collisionBox', e.target.value)}
                      placeholder={'[{"origin": [-8, 0, -8],\n"size": [16, 16, 16]}]'}
                    />
                  </label>
)}

                  <label className="bc_label">
                    <span>Selection Box:</span>
                    <textarea 
                      className="bc_input" 
                      rows={5} 
                      value={blockData.selectionBox}
                      onChange={(e) => handleUpdate('selectionBox', e.target.value)}
                      placeholder={'[{"origin": [-8, 0, -8],\n"size": [16, 16, 16]}]'}
                    />
                  </label>
                </div>
              </div>
)}
            </section>

            {/* ACTION BUTTONS */}
            <div className="bc_actions">
              <button className="bc_btn" onClick={() => setShowPreview(true)}>
                <img src={icon('book')} alt="" />Show Manifest
              </button>
              <button className="bc_btn" onClick={copyToClipboard}>
                <img src={icon('copy')} alt="" />Copy JSON
              </button>
              <button className="bc_btn bc_green" onClick={handleAddToQueue}>
                <img src={icon('queue')} alt="" />{initialData ? 'Update Block' : 'Add to Queue'}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* TEXTURE PICKER MODAL */}
      {isTextureModalOpen && (
        <TexturePickerModal 
          availableTextures={availableTextures} 
          currentSelected={activeTextureTarget === 'default' ? blockData.blockTexture : blockData.materialInstances[activeTextureTarget]?.texture}
          onSelect={(cleanName) => {
            if (activeTextureTarget === 'default') {
              handleUpdate('blockTexture', cleanName);
            } else {
              handleUpdateMaterialInstance(activeTextureTarget, 'texture', cleanName);
            }
          }}
          onClose={() => setIsTextureModalOpen(false)}
        />
      )}

      {/* MODEL PICKER MODAL */}
      {isModelModalOpen && (
        <ModelPickerModal 
          currentSelected={blockData.blockGeometry}
          onSelect={(cleanName) => handleUpdate('blockGeometry', cleanName)}
          onClose={() => setIsModelModalOpen(false)}
        />
      )}

      {/* MANIFEST PREVIEW MODAL */}
      {showPreview && (
        <ManifestModal 
          getFormattedJsonString={getFormattedJsonString}
          copyToClipboard={copyToClipboard}
          setShowPreview={setShowPreview}
        />
      )}
    </>
  );
};

export default BlockForm;
