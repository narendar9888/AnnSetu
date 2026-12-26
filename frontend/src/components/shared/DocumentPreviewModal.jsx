import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { buildSampleDocumentPdfUrl, isImageDocument } from '@/utils/pdfPreview';

export function DocumentPreviewModal({ open, onClose, document, organization }) {
  const [resolvedUrl, setResolvedUrl] = useState('');
  const [isFallbackPdf, setIsFallbackPdf] = useState(false);

  const isImg = isImageDocument(document);

  useEffect(() => {
    if (!open || !document) {
      setResolvedUrl('');
      return undefined;
    }

    const rawUrl = document.fileUrl || document.dataUrl || document.url || '';
    if (rawUrl) {
      setResolvedUrl(rawUrl);
      setIsFallbackPdf(false);
      return undefined;
    }

    const blobUrl = buildSampleDocumentPdfUrl({
      docName: document.name,
      organizationName: organization?.organizationName || organization?.name,
      registrationNumber: organization?.registrationNumber,
      status: document.status,
      contactEmail: organization?.email,
    });
    setResolvedUrl(blobUrl);
    setIsFallbackPdf(true);

    return () => {
      URL.revokeObjectURL(blobUrl);
    };
  }, [open, document, organization]);

  if (!document) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={document.name}
      description={`${organization?.organizationName || organization?.name || 'NGO'} · Status: ${document.status || 'Under Review'}`}
      size="lg"
      footer={
        <>
          <Button variant="glass" size="sm" onClick={onClose}>
            Close
          </Button>
          {resolvedUrl && (
            <>
              <a href={resolvedUrl} download={document.name || 'document.pdf'}>
                <Button variant="mint" size="sm">
                  <Download className="h-3.5 w-3.5" />
                  Download
                </Button>
              </a>
              <a href={resolvedUrl} target="_blank" rel="noreferrer">
                <Button size="sm">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open in New Tab
                </Button>
              </a>
            </>
          )}
        </>
      }
    >
      <div className="space-y-3">
        {isFallbackPdf && (
          <div className="flex items-center gap-2 rounded-xl border border-[#16A34A]/20 bg-[#DCFCE7]/50 px-3.5 py-2 text-xs text-[#14532D]">
            <FileText className="h-4 w-4 shrink-0 text-[#16A34A]" />
            <span>
              Showing generated PDF summary because no binary file was attached to this legacy/seeded record. Newly uploaded PDFs render directly from `/uploads`.
            </span>
          </div>
        )}

        {resolvedUrl && isImg ? (
          <div className="flex justify-center rounded-2xl border border-[#14532D]/12 bg-white/70 p-4">
            <img
              src={resolvedUrl}
              alt={document.name}
              className="max-h-[62vh] rounded-xl object-contain"
            />
          </div>
        ) : (
          resolvedUrl && (
            <iframe
              src={resolvedUrl}
              title={document.name}
              className="h-[62vh] w-full rounded-2xl border border-[#14532D]/15 bg-white"
            />
          )
        )}
      </div>
    </Modal>
  );
}
