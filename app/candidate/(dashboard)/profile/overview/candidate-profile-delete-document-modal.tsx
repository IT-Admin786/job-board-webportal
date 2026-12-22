import { ConfirmModal } from "@/components/common";

import type { ApiContactDocument } from "@/lib/schemas";

interface CandidateProfileDeleteDocumentModalProps {
  title: string;
  document?: ApiContactDocument;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: (document: ApiContactDocument) => void;
}

export function CandidateProfileDeleteDocumentModal({
  title,
  document,
  isLoading,
  onClose,
  onConfirm,
}: CandidateProfileDeleteDocumentModalProps) {
  return (
    <ConfirmModal
      isOpen={document !== undefined}
      onClose={onClose}
      variant="destructive"
      title={title}
      description={
        document === undefined
          ? undefined
          : `"${document.fileName}" will be removed from your profile. Applications you already submitted keep their own copy.`
      }
      confirmLabel="Delete"
      isLoading={isLoading}
      onConfirm={() => {
        if (document !== undefined) {
          onConfirm(document);
        }
      }}
    />
  );
}
