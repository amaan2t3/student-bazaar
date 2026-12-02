import React, { useMemo, useState } from 'react';

const imageTypes = ['image', 'png', 'jpg', 'jpeg', 'webp', 'svg'];

const fileIsImage = (template) => imageTypes.includes(String(template.file_type || '').toLowerCase()) || /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(template.file_url || '');
const fileIsPdf = (template) => ['pdf', 'application/pdf'].includes(String(template.file_type || '').toLowerCase()) || /\.pdf(\?|$)/i.test(template.file_url || '');

export const TemplatePreviewModal = ({ template, onClose, onUse }) => {
  const isImage = fileIsImage(template);
  const isPdf = fileIsPdf(template);
  const imageUrl = template.preview_image_url || template.file_url;
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [flipX, setFlipX] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [crop, setCrop] = useState(0);
  const [downloadFormat, setDownloadFormat] = useState('png');

  const imageStyle = useMemo(() => ({
    transform: `scale(${flipX ? -zoom : zoom}, ${zoom}) rotate(${rotation}deg)`,
    filter: `brightness(${brightness}%) contrast(${contrast}%)`,
    clipPath: crop ? `inset(${crop}% ${crop}% ${crop}% ${crop}%)` : undefined
  }), [flipX, zoom, rotation, brightness, contrast, crop]);

  const downloadEditedImage = () => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const width = Math.max(1, Math.round(image.width * (1 - crop / 50)));
      const height = Math.max(1, Math.round(image.height * (1 - crop / 50)));
      canvas.width = rotation % 180 === 0 ? width : height;
      canvas.height = rotation % 180 === 0 ? height : width;
      const context = canvas.getContext('2d');
      context.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
      context.translate(canvas.width / 2, canvas.height / 2);
      context.rotate((rotation * Math.PI) / 180);
      context.scale(flipX ? -zoom : zoom, zoom);
      context.drawImage(image, -width / 2, -height / 2, width, height);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${template.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-edited.${downloadFormat}`;
        link.click();
        URL.revokeObjectURL(url);
      }, `image/${downloadFormat}`, 0.94);
    };
    image.src = imageUrl;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4" role="dialog" aria-modal="true" aria-label={`${template.title} preview`}>
      <div className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4"><div><h2 className="font-semibold text-navy">{template.title}</h2><p className="text-xs text-slate-500">{template.category} · {template.file_type?.toUpperCase()} · {template.pricing_type === 'premium' ? 'Premium' : 'Free'}</p></div><button type="button" onClick={onClose} className="rounded-lg px-3 py-1 text-xl text-slate-400 hover:bg-slate-100" aria-label="Close preview">×</button></div>
        <div className="min-h-0 flex-1 overflow-auto bg-slate-100 p-4 sm:p-6">
          {isImage && imageUrl && <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]"><div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-xl bg-slate-900 p-4"><img src={imageUrl} alt={template.title} style={imageStyle} className="max-h-[66vh] max-w-full object-contain transition-transform" /></div><aside className="space-y-4 rounded-xl bg-white p-4"><h3 className="text-sm font-semibold text-navy">Edit image copy</h3><label className="block text-xs font-medium text-slate-600">Zoom<input type="range" min="0.5" max="2" step="0.1" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} className="w-full accent-slate-900" /></label><label className="block text-xs font-medium text-slate-600">Brightness<input type="range" min="50" max="150" value={brightness} onChange={(event) => setBrightness(Number(event.target.value))} className="w-full accent-slate-900" /></label><label className="block text-xs font-medium text-slate-600">Contrast<input type="range" min="50" max="150" value={contrast} onChange={(event) => setContrast(Number(event.target.value))} className="w-full accent-slate-900" /></label><label className="block text-xs font-medium text-slate-600">Crop<input type="range" min="0" max="20" value={crop} onChange={(event) => setCrop(Number(event.target.value))} className="w-full accent-slate-900" /></label><div className="grid grid-cols-2 gap-2"><button type="button" onClick={() => setRotation((value) => (value + 90) % 360)} className="rounded-lg border border-slate-200 px-2 py-2 text-xs font-semibold">Rotate</button><button type="button" onClick={() => setFlipX((value) => !value)} className="rounded-lg border border-slate-200 px-2 py-2 text-xs font-semibold">Flip</button></div><div className="flex gap-2"><select value={downloadFormat} onChange={(event) => setDownloadFormat(event.target.value)} className="rounded-lg border border-slate-200 px-2 text-xs"><option value="png">PNG</option><option value="jpeg">JPG</option><option value="webp">WEBP</option></select><button type="button" onClick={downloadEditedImage} className="flex-1 rounded-lg bg-navy px-2 py-2 text-xs font-semibold text-white">Download edited</button></div></aside></div>}
          {isPdf && template.file_url && <div className="overflow-hidden rounded-xl bg-white"><iframe title={`${template.title} PDF`} src={`${template.file_url}#view=FitH`} className="h-[72vh] min-h-[520px] w-full" /></div>}
          {!isImage && !isPdf && <div className="mx-auto max-w-xl rounded-xl bg-white p-12 text-center"><p className="text-sm text-slate-600">This DOC/DOCX template can be downloaded and edited in Microsoft Word or another compatible editor.</p></div>}
        </div>
        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 px-5 py-4"><a href={template.file_url} download target="_blank" rel="noreferrer" className="inline-flex items-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-navy hover:bg-slate-50">Download original</a><button type="button" onClick={() => { onUse(template.id); onClose(); }} className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Edit in CV builder</button></div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;
