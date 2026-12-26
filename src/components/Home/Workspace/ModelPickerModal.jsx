import React, { useState, useRef, useEffect } from 'react';
import { icon } from './icons';
import './workspace.css';
import { useModels } from '../../../hooks/ModelContext'; // Ayusin ang path kung saan mo nilagay ang ModelContext

// Helper component para sa SVG preview
const MiniModelPreview = ({ content }) => {
  try {
    let geos = [];
    if (Array.isArray(content)) {
      geos = content;
    } else if (content?.["minecraft:geometry"]) {
      geos = content["minecraft:geometry"];
    } else if (content?.format_version && content?.['minecraft:geometry']) {
      geos = content['minecraft:geometry'];
    }

    const targetGeo = geos[0] || content;
    const bones = targetGeo?.bones || [];

    if (!bones || bones.length === 0) return null;

    const allCubes = [];
    bones.forEach(bone => {
      if (bone.cubes) {
        bone.cubes.forEach(cube => allCubes.push(cube));
      }
    });

    if (allCubes.length === 0) return null;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    allCubes.forEach(cube => {
      const origin = cube.origin || [0, 0, 0];
      const size = cube.size || [16, 16, 16];
      const x = origin[0];
      const y = origin[1];
      const w = Math.max(size[0], 1);
      const h = Math.max(size[1], 1);

      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x + w > maxX) maxX = x + w;
      if (y + h > maxY) maxY = y + h;
    });

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2; 
    const maxDim = Math.max(maxX - minX, maxY - minY, 24);
    const padding = maxDim * 0.4; 
    const vbSize = maxDim + padding * 2;
    const vbX = centerX - vbSize / 2;
    const vbY = centerY - vbSize / 2 - 15;

    return (
      <svg viewBox={`${vbX} ${vbY} ${vbSize} ${vbSize}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <g transform="scale(1, -1)">
          {allCubes.map((cube, i) => {
            const origin = cube.origin || [0, 0, 0];
            const size = cube.size || [16, 16, 16];
            return (
              <rect
                key={i}
                x={origin[0]}
                y={origin[1]}
                width={Math.max(size[0], 1)}
                height={Math.max(size[1], 1)}
                fill="rgba(127, 216, 107, 0.3)"
                stroke="#a4dd82"
                strokeWidth={vbSize * 0.015}
                rx={vbSize * 0.01}
              />
            );
          })}
        </g>
      </svg>
    );
  } catch (err) {
    return null;
  }
};

const ModelPickerModal = ({ currentSelected, onSelect, onClose }) => {
  const { geometries, setGeometries, dirHandle, setDirHandle } = useModels();
  const [modalSearchQuery, setModalSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const folderInputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Keyboard Escape listener para mag-close ang modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Centralized update function na nagse-save din sa disk kung may active dirHandle
  const updateGeometries = async (updater, newAddedGeos = []) => {
    const nextState = typeof updater === 'function' ? updater(geometries) : updater;
    setGeometries(nextState);

    if (dirHandle && newAddedGeos.length > 0) {
      try {
        for (const geo of newAddedGeos) {
          const fileHandle = await dirHandle.getFileHandle(geo.name, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(JSON.stringify(geo.content, null, 2));
          await writable.close();
        }
      } catch (err) {
        console.error("Hindi maisulat nang direkta sa folder:", err);
      }
    }
  };

  // Recursive reader para sa Directory Picker
  const readDirectoryRecursive = async (handle, pathPrefix = '') => {
    let filesList = [];
    for await (const entry of handle.values()) {
      const currentPath = pathPrefix ? `${pathPrefix}/${entry.name}` : entry.name;
      if (entry.kind === 'file') {
        const name = entry.name.toLowerCase();
        if (name.endsWith('.json') && !name.includes('manifest') && !name.includes('pack_icon')) {
          try {
            const file = await entry.getFile();
            const textContent = await file.text();
            const content = JSON.parse(textContent);
            
            if (content?.["minecraft:geometry"] || content?.format_version || Array.isArray(content)) {
              filesList.push({
                name: entry.name,
                path: currentPath,
                content: content
              });
            }
          } catch (err) {
            console.error(`Skipped ${currentPath}: Invalid JSON`);
          }
        }
      } else if (entry.kind === 'directory') {
        const subFiles = await readDirectoryRecursive(entry, currentPath);
        filesList = filesList.concat(subFiles);
      }
    }
    return filesList;
  };

  // Pagbukas ng Parent Directory (Open Models Folder)
  const handlePickDirectory = async () => {
    if (!window.showDirectoryPicker) {
      folderInputRef.current?.click();
      return;
    }

    try {
      setIsLoading(true);
      setLoadingProgress(20);
      
      const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
      setDirHandle(handle);

      setLoadingProgress(50);
      const loadedGeos = await readDirectoryRecursive(handle);
      setLoadingProgress(100);
      
      setGeometries(loadedGeos);
      setIsLoading(false);
      alert(`Matagumpay na nai-load ang ${loadedGeos.length} geometry files mula sa folder!`);
    } catch (err) {
      setIsLoading(false);
      if (err.name !== 'AbortError') {
        console.error("Error picking directory:", err);
      }
    }
  };

  // Pag-add ng manual files o folder upload
  const handleFilesAddition = async (fileList) => {
    if (!dirHandle) {
      alert("Mangyaring i-click muna ang 'Open Models Folder' bago magdagdag ng files.");
      return;
    }
    if (!fileList || fileList.length === 0) return;

    const validFiles = Array.from(fileList).filter(file => {
      const name = file.name.toLowerCase();
      return name.endsWith('.json') && !name.includes('manifest') && !name.includes('pack_icon');
    });

    if (validFiles.length === 0) {
      alert("Mangyaring pumili o mag-drop ng mga valid geometry .json files.");
      return;
    }

    setIsLoading(true);
    const newGeos = [];

    for (const file of validFiles) {
      try {
        const textContent = await file.text();
        const content = JSON.parse(textContent);
        newGeos.push({
          name: file.name,
          path: file.webkitRelativePath || file.name,
          content: content
        });
      } catch (err) {
        console.error(`Hindi nabasa ang ${file.name}`);
      }
    }

    if (newGeos.length > 0) {
      await updateGeometries(prev => {
        const existingPaths = new Set(prev.map(g => g.path));
        const uniqueNewGeos = newGeos.filter(g => !existingPaths.has(g.path));
        return [...prev, ...uniqueNewGeos];
      }, newGeos);

      alert(`Matagumpay na naidagdag at naisave ang ${newGeos.length} model file(s)!`);
    }

    setIsLoading(false);
  };

  // Pagbura ng Model
  const handleDeleteGeo = async (targetPath, e) => {
    e.stopPropagation();
    await updateGeometries(prev => prev.filter(geo => geo.path !== targetPath));
    
    if (dirHandle) {
      try {
        await dirHandle.removeEntry(targetPath);
      } catch (err) {
        console.warn("Hindi nabura sa disk folder:", err);
      }
    }
  };

  const searchNeedle = modalSearchQuery.toLowerCase();
  const filteredModels = geometries.filter((geo) => {
    const name = (geo?.name || '').toLowerCase();
    const path = (geo?.path || '').toLowerCase();
    return name.includes(searchNeedle) || path.includes(searchNeedle);
  });

  return (
    <div className="bc bc_overlay" onClick={onClose}>
      <div className="bc_modal bc_picker_modal" role="dialog" aria-modal="true" aria-label="Choose a block model" onClick={(e) => e.stopPropagation()}>
        
        {/* HEADER / ACTIONS */}
        <div className="bc_hero">
          <img src={icon('basic')} alt="" />
          <div>
            <p className="bc_eyebrow">WORKSPACE</p>
            <h2>Select Block Model</h2>
          </div>
          <button className="bc_btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="bc_tools">
          
          <div>
            <div>
              <input 
                type="text"
                className="bc_input"
                placeholder="Search models..." 
                value={modalSearchQuery}
                onChange={(e) => setModalSearchQuery(e.target.value)}
              />
            </div>

            {/* FOLDER PICKER & FILE UPLOAD BUTTONS */}
            <div>
              <input 
                ref={fileInputRef}
                type="file"
                hidden
                accept=".json"
                multiple
                onChange={(e) => handleFilesAddition(e.target.files)}
              />

              <button
                className="bc_btn"
                onClick={handlePickDirectory}
                disabled={isLoading}
              >
                {isLoading ? `Loading... (${loadingProgress}%)` : <><img src={icon('folder')} alt="" />Open Models Folder</>}
              </button>

              <button
                className="bc_btn bc_green"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading || !dirHandle}
              >
                + Add Model Files
              </button>
            </div>
          </div>

        </div>

        {/* BODY / LIST OF MODELS */}
        <div className="bc_models">
          {!dirHandle ? (
            <p>
              Mag-link muna ng <b>resource_pack/models</b> folder bago makapili ng models.
            </p>
          ) : isLoading && geometries.length === 0 ? (
            <div>
              <p>Binabasa ang mga model files... {loadingProgress}%</p>
            </div>
          ) : geometries.length === 0 ? (
            <p>
              Wala pang nakitang models sa napiling folder.
            </p>
          ) : filteredModels.length === 0 ? (
            <p>
              Walang nahanap na model na tumutugma sa "{modalSearchQuery}".
            </p>
          ) : (
            <div className="bc_grid">
              {filteredModels.map((geo, index) => {
                const cleanDisplayName = (geo?.name || 'unnamed_model').replace(/(\.geo)?\.json$/, "");
                const isSelected = currentSelected === cleanDisplayName;

                return (
                  <div 
                    key={index}
                    className={`bc_card${isSelected ? ' selected' : ''}`}

                    onClick={() => {
                      onSelect(cleanDisplayName);
                      onClose();
                    }}
                  >
                    <div>
                      <span>
                        {cleanDisplayName}
                      </span>
                      
                      <div>
                        <span className="bc_tag">
                        GEO
                        </span>
                        <button
                          onClick={(e) => handleDeleteGeo(geo.path, e)}
                          className="bc_btn bc_red"
                        title="Delete model"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="bc_preview">
                    <MiniModelPreview content={geo.content} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="bc_actions">
          <button 
            className="bc_btn"
            onClick={onClose}
          >
            Close (Esc)
          </button>
        </div>

      </div>
    </div>
  );
};

ModelPickerModal.displayName = 'ModelPickerModal';

export default ModelPickerModal;