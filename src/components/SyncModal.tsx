import React, { useRef, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Download, Upload, X } from 'lucide-react';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface Props {
  progress: StudyProgressState;
  onImport: (raw: string) => { ok: boolean; message: string };
  onClose: () => void;
}

export const SyncModal: React.FC<Props> = ({ progress, onImport, onClose }) => {
  const [pasteValue, setPasteValue] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const qCount = Object.keys(progress.questionAttempts).length;
  const mcCount = Object.keys(progress.microCheckAnswers).length;
  const cardCount = Object.keys(progress.cardSchedules).length;

  const buildPayload = () =>
    JSON.stringify(
      {
        app: 'mcat-mastery-studio',
        version: 1,
        exportedAt: new Date().toISOString(),
        state: progress,
      },
      null,
      2
    );

  const handleDownloadJson = () => {
    const json = buildPayload();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const date = new Date().toISOString().slice(0, 10);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mcat-mastery-progress-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatus({ ok: true, message: 'Backup file downloaded! Import it on your other device anytime.' });
  };

  const handleCopyCode = async () => {
    try {
      const compact = JSON.stringify({ version: 1, state: progress });
      const code = 'MCAT-SYNC:' + btoa(unescape(encodeURIComponent(compact)));
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setStatus({ ok: true, message: 'Sync code copied! Text/AirDrop it to your other device and paste below.' });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus({ ok: false, message: 'Clipboard blocked by browser — use Download Backup File instead.' });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImport(String(reader.result || ''));
      setStatus(res);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePasteImport = () => {
    const res = onImport(pasteValue);
    setStatus(res);
    if (res.ok) setPasteValue('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#13293D]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#F9F7F2] w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl border border-[#E6E0D4] shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white px-5 py-4 border-b border-[#E6E0D4] flex items-center justify-between gap-3 rounded-t-3xl sm:rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#13293D] text-[#F4D08B] flex items-center justify-center shrink-0">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-clinical text-lg font-bold text-[#13293D] leading-tight">
                Export & Import Progress
              </h3>
              <p className="text-[11px] text-[#556575]">Move study state between Laptop & iPhone</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#FAF8F4] text-[#556575] cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Current Device Summary */}
          <div className="bg-white rounded-xl border border-[#E6E0D4] p-3.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#13293D]">Saved on this device:</span>
            <span className="font-mono-lab text-[11px] text-[#1C7268] font-semibold">
              {mcCount}/25 Primer · {qCount}/50 Qs · {cardCount} Cards
            </span>
          </div>

          {/* Export Section */}
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 space-y-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1C7268]">
                1. Export From This Device
              </div>
              <p className="text-xs text-[#556575] mt-0.5">
                Download a backup file or copy a compact Sync Code to send via Messages, Notes, or AirDrop.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={handleDownloadJson}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#F4D08B]" /> Download Backup (.json)
              </button>
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF8F4] hover:bg-[#EFEAE0] border border-[#E6E0D4] text-[#13293D] text-xs font-semibold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1C7268]" /> Copied Sync Code!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy Sync Code
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Import Section */}
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 space-y-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2D5B88]">
                2. Import Onto This Device
              </div>
              <p className="text-xs text-[#556575] mt-0.5">
                Select a previously saved <code>.json</code> backup or paste a Sync Code below.
              </p>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept=".json,application/json,text/plain"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#EEF3F7] hover:bg-[#E1EBF2] border border-[#2D5B88]/25 text-[#13293D] text-xs font-semibold cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#2D5B88]" /> Choose Backup File (.json)
            </button>

            <div className="space-y-2">
              <textarea
                rows={3}
                value={pasteValue}
                onChange={(e) => setPasteValue(e.target.value)}
                placeholder="Or paste MCAT-SYNC:... code (or JSON) here..."
                className="w-full p-2.5 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] font-mono-lab text-[11px] text-[#13293D] placeholder:text-[#94A3B8] focus:outline-hidden focus:border-[#13293D]"
              />
              <button
                disabled={!pasteValue.trim()}
                onClick={handlePasteImport}
                className="w-full py-2.5 rounded-xl bg-[#1C7268] hover:bg-[#155951] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
              >
                Restore From Pasted Code
              </button>
            </div>
          </div>

          {status && (
            <div
              className={`p-3 rounded-xl text-xs font-medium border ${
                status.ok
                  ? 'bg-[#EBF8F5] border-[#1C7268]/35 text-[#10453F]'
                  : 'bg-[#FDF2F3] border-[#B23A48]/35 text-[#7A1E29]'
              }`}
            >
              {status.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
