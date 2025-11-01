// src/pages/Videos.tsx
import { useOutletContext } from "react-router-dom";

const Videos = () => {
  const { showToast } = useOutletContext<any>();

  return (
    <div className="p-6 bg-white rounded-3xl shadow">
      <h2 className="text-2xl font-semibold mb-4">🎬 Video Library</h2>
      <p className="text-gray-600">Here you can manage and upload your videos.</p>

      <button
        className="mt-4 rounded-full bg-[#1196a3] px-4 py-2 text-white"
        onClick={() => showToast("Video upload feature coming soon!")}
      >
        Upload Video
      </button>
    </div>
  );
};

export default Videos;
