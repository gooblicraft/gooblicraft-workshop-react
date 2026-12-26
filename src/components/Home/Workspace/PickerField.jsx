import { icon } from './icons';

// A field that opens a picker. The whole box is one button, so it works by mouse and keyboard.
const PickerField = ({ label, value, placeholder, preview, emblem = 'basic', onOpen, onClear }) => (
  <div className="bc_field">
    <span>{label}</span>
    <div className={`bc_picker${value ? ' filled' : ''}`}>
      <button type="button" className="bc_picker_main" onClick={onOpen} title={value || placeholder}>
        {preview && <img src={preview} alt="" />}
        <span className="bc_picker_text">{value || placeholder}</span>
        {/* 16x14 pixel-art folder with the chosen emblem on its front */}
        <span className="bc_folder" aria-hidden="true">
          <svg viewBox="0 0 16 14" shapeRendering="crispEdges">
            <path fill="#1c130c" d="M1 0h6v1h1v1h7v1h1v10h-1v1H1v-1H0V1h1z" />
            <path fill="#8a5a2b" d="M1 1h6v1h1v1h7v2H1z" />
            <path fill="#d89c4a" d="M1 4h14v9H1z" />
            <path fill="#f7d188" d="M1 4h14v1H2v7H1z" />
            <path fill="#a86f30" d="M14 5h1v8H1v-1h13z" />
          </svg>
          <img src={icon(emblem)} alt="" />
        </span>
      </button>
      {value && (
        <button type="button" className="bc_picker_clear" onClick={onClear} aria-label={`Clear ${label}`} title="Clear">
          ✕
        </button>
      )}
    </div>
  </div>
);

export default PickerField;
