import { ConfirmModal } from "@/components/common";

import type { ApiContactDocument } from "@/lib/schemas";

interface CandidateDeleteDocumentModalProps {
  title: string;
  document?: ApiContactDocument;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: (document: ApiContactDocument) => void;
}

export function CandidateDeleteDocumentModal({
  title,
  document,
  isLoading,
  onClose,
  onConfirm,
}: CandidateDeleteDocumentModalProps) {
  const isOpen = document !== undefined;

  return (
    <ConfirmModal
      isOpen={isOpen}
      onClose={onClose}
      variant="destructive"
      title={title}
      description={
        isOpen
          ? `"${document.fileName}" will be removed from your profile. Applications you already submitted keep their own copy.`
          : undefined
      }
      confirmLabel="Delete"
      isLoading={isLoading}
      onConfirm={() => {
        if (isOpen) {
          onConfirm(document);
        }
      }}
    />
  );
}
