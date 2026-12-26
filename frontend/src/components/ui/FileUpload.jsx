import { useRef } from 'react';
import { FileText, Image as ImageIcon, Upload, X } from 'lucide-react';
import { cn } from '@/utils/formatters';

export function FileUpload({
  label = 'Upload file',
  accept = 'image/*',
  value,
  onChange,
  helperText,
  presets = [],
  className = '',
}) {
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange?.({
        name: file.name,
        size: file.size,
        type: file.type,
        dataUrl: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const isImage = value?.dataUrl?.startsWith('data:image') || value?.url;

  return (
    <div className={cn('space-y-2', className)}>
      {label && <label className="block text-xs font-medium text-[#14532D]">{label}</label>}
      <div
        onClick={() => inputRef.current?.click()}
        className="group relative flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-dashed border-[#14532D]/25 bg-white/60 px-4 py-4 backdrop-blur-sm transition-colors hover:border-[#16A34A] hover:bg-[#F0FDF4]/70"
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        {value ? (
          <div className="flex items-center gap-3 min-w-0">
            {isImage ? (
              <img
                src={value.dataUrl || value.url}
                alt={value.name || 'Uploaded preview'}
                className="h-12 w-12 rounded-xl object-cover border border-[#14532D]/15"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#14532D]">
                <FileText className="h-5 w-5" strokeWidth={1.6} />
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#14532D]">
                {value.name || value.label || 'Selected file'}
              </p>
              <p className="text-xs text-slate-500">Click to replace</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCFCE7]/80 text-[#14532D] group-hover:bg-[#16A34A] group-hover:text-white transition-colors">
              <Upload className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800">
                Choose a file from device
              </p>
              <p className="text-xs text-slate-500">
                {helperText || 'PNG, JPG, or PDF up to 5 MB'}
              </p>
            </div>
          </div>
        )}

        {value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange?.(null);
            }}
            aria-label="Remove file"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        )}
      </div>

      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="text-[11px] text-slate-500 flex items-center gap-1 mr-1">
            <ImageIcon className="h-3 w-3" /> Quick sample:
          </span>
          {presets.map((preset) => (
            <button
              key={preset.url}
              type="button"
              onClick={() => onChange?.({ name: preset.label, url: preset.url })}
              className="rounded-lg border border-[#14532D]/15 bg-white/75 px-2.5 py-1 text-[11px] font-medium text-[#14532D] hover:bg-[#DCFCE7]/70 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
