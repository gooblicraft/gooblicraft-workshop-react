import React, { useState, useRef } from 'react';
import { icon } from './icons';
import BlockForm from './BlockForm';
import { BLOCK_TYPES } from './blocks';

const SHORT_NAMES = {
  basic: 'Basic', slab: 'Slab', rotatable: 'Turn', pushable: 'Push', vertical1x2: '1x2 Vert.',
  vertical2x2: '2x2 Vert.', horizontable: 'Orient', horizontal1x2: '1x2 Horiz.', horizontal2x2: '2x2 Horiz.',
};

const BlockCreator = ({ onSwitch }) => {
  const [activeOption, setActiveOption] = useState('basic');
  const [createdBlocks, setCreatedBlocks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [hasUnsavedProgress, setHasUnsavedProgress] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileQueueOpen, setMobileQueueOpen] = useState(false);

  const editingBlock = createdBlocks.find((block) => block.id === editingId);

  const canDiscard = () =>
    !hasUnsavedProgress ||
    window.confirm('Do you want to discontinue your current progress before we proceed?');

  // Shows a blank form (block = undefined) or a queued block in the form.
  const openForm = (option, block) => {
    setActiveOption(option);
    setEditingId(block?.id ?? null);
    setHasUnsavedProgress(false);
    setMobileMenuOpen(false);
    setMobileQueueOpen(false);
  };

  const handleTabSwitch = (nextOption) => {
    if (activeOption === nextOption && !editingBlock) return;
    if (canDiscard()) openForm(nextOption);
  };

  // Clicking the block that is already open closes it again.
  const handleEditBlock = (block) => {
    if (!canDiscard()) return;
    const type = BLOCK_TYPES.find((t) => t.queueType === block.blockType);
    openForm(type.id, block.id === editingId ? undefined : block);
  };

  const handleAddBlockToQueue = (blockData, blockType) => {
    const blockName = blockData.blockName || 'custom_block';
    const taken = createdBlocks.some(
      (b) => b.id !== editingBlock?.id && b.blockName === blockName && b.blockType === blockType,
    );
    if (taken) {
      alert(`A ${blockType} block with the identifier name "${blockName}" is already in the queue!`);
      return;
    }
    const saved = { ...blockData, blockType, id: editingBlock?.id ?? `${Date.now()}-${Math.random()}` };
    setCreatedBlocks((prev) =>
      editingBlock ? prev.map((b) => (b.id === saved.id ? saved : b)) : [...prev, saved],
    );
    setEditingId(null);
    setHasUnsavedProgress(false);
    alert(`Successfully ${editingBlock ? 'updated' : 'added'} "${blockName}" in the Block Queue!`);
  };

  const handleRemoveFromQueue = (block) => {
    if (!window.confirm(`Are you sure you want to remove "${block.blockName}" from the queue?`)) return;
    setCreatedBlocks((prev) => prev.filter((b) => b.id !== block.id));
  };

  const handleClearQueue = () => {
    if (createdBlocks.length === 0) return;
    if (window.confirm("Are you sure you want to clear all queued blocks?")) {
      setCreatedBlocks([]);
    }
  };

  const handleSaveAllBlocks = async () => {
    if (createdBlocks.length === 0) {
      alert("No blocks in the queue to save.");
      return;
    }

    if (!window.showDirectoryPicker) {
      alert('Your browser does not support folder selection.');
      return;
    }

    try {
      alert("Please select your 'behavior_pack' folder (or the folder containing 'blocks').");
      const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      
      let blocksHandle;
      
      try {
        blocksHandle = await dirHandle.getDirectoryHandle('blocks', { create: true });
      } catch (e) {
        const bpHandle = await dirHandle.getDirectoryHandle('behavior_pack', { create: true });
        blocksHandle = await bpHandle.getDirectoryHandle('blocks', { create: true });
      }

      await Promise.all(
        createdBlocks.map(async (block) => {
          const fileName = `${block.blockName || 'custom_block'}.json`;
          const fileHandle = await blocksHandle.getFileHandle(fileName, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(`${block.jsonContent}\n`);
          await writable.close();
        })
      );

      alert(`Successfully saved ${createdBlocks.length} block(s) to behavior_pack/blocks/!`);
      setCreatedBlocks([]);
      setHasUnsavedProgress(false);
    } catch (error) {
      if (error && error.name !== 'AbortError') {
        console.error("Error saving blocks:", error);
        alert('Failed to save blocks. Please check the console for details.');
      }
    }
  };

  const activeType = BLOCK_TYPES.find((type) => type.id === activeOption);
  const typesRef = useRef(null);
  const slide = (direction) => typesRef.current.scrollBy({ left: direction * 190, behavior: 'smooth' });
  const toggle = (menu) => {
    setMobileMenuOpen(menu === 'menu' && !mobileMenuOpen);
    setMobileQueueOpen(menu === 'queue' && !mobileQueueOpen);
  };

  return (
    <div className="bc_layout">
      <aside className={`bc bc_side${mobileMenuOpen ? ' open' : ''}`}>
        <div className="bc_top">
        <button className="bc_btn bc_switch" onClick={onSwitch}>
          <img src={icon('packchest')} alt="" />
          Pack Generator
        </button>
        <button type="button" className="bc_btn bc_queue_toggle" aria-expanded={mobileQueueOpen} onClick={() => toggle('queue')}>
          Queue ({createdBlocks.length})
        </button>
        </div>
        <h3>Block Types</h3>
        <div className="bc_slider">
          <button type="button" className="bc_btn bc_arrow" aria-label="Previous block types" onClick={() => slide(-1)}>‹</button>
          <div className="bc_types" ref={typesRef}>
          {BLOCK_TYPES.map((type) => (
            <button key={type.id} title={type.label} aria-pressed={activeOption === type.id} onClick={() => handleTabSwitch(type.id)}>
              <img src={icon(type.id)} alt="" />
              <span>{SHORT_NAMES[type.id] || type.label}</span>
            </button>
          ))}
          </div>
          <button type="button" className="bc_btn bc_arrow" aria-label="More block types" onClick={() => slide(1)}>›</button>
        </div>
      </aside>

      <main className="bc_main">
        <BlockForm
          key={`${activeType.id}-${editingBlock?.id ?? 'new'}`} // reloads the form
          initialData={editingBlock}
          type={activeType}
          onAddBlock={(data) => handleAddBlockToQueue(data, activeType.queueType)}
          onFormChange={() => setHasUnsavedProgress(true)}
        />
      </main>

      <aside className={`bc bc_queue${mobileQueueOpen ? ' open' : ''}`}>
        <div className="bc_list">
          <h3>Block Queue ({createdBlocks.length})</h3>
          {createdBlocks.length === 0 ? (
            <p>No blocks in queue.</p>
          ) : (
            createdBlocks.map((block) => (
              <div className={`bc_item${block.id === editingId ? ' editing' : ''}`} key={block.id}>
                <button className="bc_open" onClick={() => handleEditBlock(block)} title="Click to edit">
                  <span>{block.blockName}</span>
                  <small>{block.blockType}</small>
                </button>
                <button className="bc_btn bc_red" onClick={() => handleRemoveFromQueue(block)} title="Remove">✕</button>
              </div>
            ))
          )}
        </div>
        <div className="bc_queue_actions">
          <button className="bc_btn bc_red" onClick={handleClearQueue}><img src={icon('trash')} alt="" />Clear</button>
          <button className="bc_btn bc_green" onClick={handleSaveAllBlocks}><img src={icon('chest')} alt="" />Save All</button>
        </div>
      </aside>
    </div>
  );
};

export default BlockCreator;
