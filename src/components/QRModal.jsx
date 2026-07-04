import { QRCodeSVG } from "qrcode.react";

export default function QRModal({ qrData, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-5">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Scan Your Code</h2>

        <div className="flex justify-center mb-6">
          <QRCodeSVG value={qrData} size={260} includeMargin={true} />
        </div>

        <div className="bg-gray-100 rounded-lg p-3 mb-6">
          <p className="text-xs text-gray-500 mb-2">Bank Reference</p>

          <p className="text-xs break-all">{qrData}</p>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-gray-400 text-white rounded-xl p-3 font-bold"
        >
          Close
        </button>
      </div>
    </div>
  );
}
