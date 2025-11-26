import { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

const SignaturePad = ({ onSave, onClear, label = 'Paraf Digital' }) => {
  const sigPad = useRef(null);
  const [isEmpty, setIsEmpty] = useState(true);

  const handleClear = () => {
    sigPad.current?.clear();
    setIsEmpty(true);
    if (onClear) onClear();
  };

  const handleSave = () => {
    if (sigPad.current && !sigPad.current.isEmpty()) {
      const dataURL = sigPad.current.toDataURL();
      setIsEmpty(false);
      if (onSave) onSave(dataURL);
    }
  };

  const handleBegin = () => {
    setIsEmpty(false);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="border-2 border-gray-300 rounded-lg bg-white">
        <SignatureCanvas
          ref={sigPad}
          canvasProps={{
            width: 500,
            height: 200,
            className: 'w-full h-48'
          }}
          onBegin={handleBegin}
          backgroundColor="#ffffff"
          penColor="#000000"
        />
      </div>
      <div className="flex gap-2 mt-2">
        <button
          type="button"
          onClick={handleClear}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
        >
          Hapus
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isEmpty}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Simpan Paraf
        </button>
      </div>
    </div>
  );
};

export default SignaturePad;



