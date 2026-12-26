import React, { useState, useRef, useEffect } from 'react';
import { icon } from './icons';
import './workspace.css';
import { useTextures } from '../../../hooks/TextureContext'; 

const TexturePickerModal = ({ currentSelected, onSelect, onClose }) => {
  const { textures, setTextures, dirHandle, setDirHandle } = useTextures();
  const [modalSearchQuery, setModalSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);

  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const saveTerrainTextureJson = async (texturesDirHandle, loadedTextures) => {
    try {
      const textureDataObj = {};
      loadedTextures.forEach(tex => {
        const cleanName = tex.name.replace(/\.[^/.]+$/, "");
        textureDataObj[cleanName] = { "textures": [{ "path": `textures/blocks/${cleanName}` }] };
      });
      const terrainJsonContent = {
        "resource_pack_name": "custom_addon",
        "texture_name": "atlas.terrain",
        "padding": 8,
        "num_mip_levels": 4,
        "texture_data": textureDataObj
      };
      const terrainFileHandle = await texturesDirHandle.getFileHandle('terrain_texture.json', { create: true });
      const writable = await terrainFileHandle.createWritable();
      await writable.write(JSON.stringify(terrainJsonContent, null, 2));
      await writable.close();
    } catch (error) { console.error("Error saving terrain_texture.json:", error); }
  };

  const loadTextures = async (blocksHandle, texturesHandle) => {
    const loadedTextures = [];
    for await (const entry of blocksHandle.values()) {
      if (entry.kind === 'file' && entry.name.endsWith('.png')) {
        const file = await entry.getFile();
        const url = URL.createObjectURL(file);
        loadedTextures.push({ name: entry.name, url });
      }
    }
    setTextures(loadedTextures);
    return loadedTextures;
  };

  const handlePickDirectory = async () => {
    if (!window.showDirectoryPicker) return;
    try {
      setIsLoading(true);
      setLoadingMessage("Binubuksan ang textures folder...");
      const texturesHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
      const blocksHandle = await texturesHandle.getDirectoryHandle('blocks', { create: true });
      
      setDirHandle(texturesHandle);
      const loaded = await loadTextures(blocksHandle, texturesHandle);
      await saveTerrainTextureJson(texturesHandle, loaded);
      setIsLoading(false);
    } catch (error) { setIsLoading(false); if (error.name !== 'AbortError') console.error(error); }
  };

  const handleFilesAddition = async (fileList) => {
    if (!dirHandle) { alert("Please open the textures folder first."); return; }
    
    const filesArray = Array.from(fileList).filter(f => f.type === 'image/png');
    if (filesArray.length === 0) return;

    try {
      setIsLoading(true);
      let processedCount = 0;
      const blocksHandle = await dirHandle.getDirectoryHandle('blocks', { create: true });
      
      for (const file of filesArray) {
        const fileHandle = await blocksHandle.getFileHandle(file.name, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(file);
        await writable.close();
        processedCount++;
        setProgressPercent(Math.round((processedCount / filesArray.length) * 100));
        setLoadingMessage(`Saving textures... ${processedCount}/${filesArray.length}`);
      }

      setLoadingMessage("Updating terrain_texture.json...");
      const loaded = await loadTextures(blocksHandle, dirHandle);
      await saveTerrainTextureJson(dirHandle, loaded);
      
      setIsLoading(false);
    } catch (error) { setIsLoading(false); console.error(error); }
  };

  const deleteTexture = async (fileName, e) => {
    e.stopPropagation();
    try {
      setIsLoading(true);
      const blocksHandle = await dirHandle.getDirectoryHandle('blocks');
      await blocksHandle.removeEntry(fileName);
      const loaded = await loadTextures(blocksHandle, dirHandle);
      await saveTerrainTextureJson(dirHandle, loaded);
      setIsLoading(false);
    } catch (error) { setIsLoading(false); alert(`Failed to delete.`); }
  };

  // SMART SEARCH: Pinapalitan ang space ng underscore (_) para madaling mahanap
  const formattedSearchQuery = modalSearchQuery.trim().toLowerCase().replace(/\s+/g, '_');
  const filteredTextures = textures.filter(t => 
    t.name.toLowerCase().includes(formattedSearchQuery)
  );

  return (
    <div className="bc bc_overlay" onClick={onClose}>
      {isLoading && (
        <div className="bc_loading">
          <p>{loadingMessage}</p>
          <progress max="100" value={progressPercent} />
        </div>
      )}

      <div className="bc_modal bc_picker_modal" role="dialog" aria-modal="true" aria-label="Choose a texture" onClick={(e) => e.stopPropagation()}>
        <div className="bc_hero">
          <img src={icon('painting')} alt="" />
          <div>
            <p className="bc_eyebrow">WORKSPACE</p>
            <h2>Select Texture</h2>
          </div>
          <button className="bc_btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="bc_tools">
          <div>
            <div>
              <input type="text" className="bc_input" placeholder="Search textures..." value={modalSearchQuery} onChange={(e) => setModalSearchQuery(e.target.value)} />
            </div>
            <div>
              <button className="bc_btn" onClick={handlePickDirectory}>
                <img src={icon('folder')} alt="" />Open Folder
              </button>
              <button className="bc_btn bc_green" onClick={() => fileInputRef.current.click()} disabled={!dirHandle}>+ Add Files</button>
              <input ref={fileInputRef} type="file" hidden multiple accept="image/png" onChange={(e) => handleFilesAddition(e.target.files)} />
            </div>
          </div>
        </div>

        <div className="bc_models">
          {textures.length === 0 ? (
            <p>Mag-link muna ng <b>resource_pack/textures</b> folder o mag-add ng files para makita ang iyong mga textures.</p>
          ) : filteredTextures.length === 0 ? (
            <p>Walang texture na tumutugma sa "{modalSearchQuery}".</p>
          ) : (
            <div className="bc_grid bc_textures">
              {filteredTextures.map((tex) => {
                const cleanName = tex.name.replace(/\.[^/.]+$/, '');
                return (
                  <div key={tex.name} className={`bc_card${currentSelected === cleanName ? ' selected' : ''}`} onClick={() => { onSelect(cleanName); onClose(); }} title={tex.name}>
                    <button className="bc_btn bc_red" onClick={(e) => deleteTexture(tex.name, e)} title="Delete texture">✕</button>
                    <div className="bc_preview"><img src={tex.url} alt={tex.name} /></div>
                    <span>{cleanName}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bc_actions">
          <button className="bc_btn" onClick={onClose}>Close (Esc)</button>
        </div>
      </div>
    </div>
  );
};

export default TexturePickerModal;
