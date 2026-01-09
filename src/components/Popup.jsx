import { useState, useEffect } from "react";

const Popup = () => {
  const [colors, setColors] = useState([]);

  useEffect(() => {
    chrome.runtime.sendMessage({ action: "getColors" }, (response) => {
      if (response?.colors) setColors(response.colors);
    });
  }, []);

  const copyToClipboard = (color) => {
    navigator.clipboard.writeText(color);
  };

  return (
    <div className="w-80 p-6 bg-white bg-opacity-10 backdrop-blur-lg shadow-xl rounded-xl border border-white/20 text-center text-white flex flex-col items-center">
      <h2 className="text-2xl font-bold text-yellow-400 drop-shadow-lg">
        🎨 Extracted Colors
      </h2>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {colors.map((color, index) => (
          <div
            key={index}
            className="w-12 h-12 rounded-lg cursor-pointer shadow-md transition-transform transform hover:scale-110"
            style={{ backgroundColor: color }}
            onClick={() => copyToClipboard(color)}
            title="Click to Copy"
          />
        ))}
      </div>

      <p className="mt-3 text-sm opacity-80">Click a color to copy!</p>
    </div>
  );
};

export default Popup;
