"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

/**
 * What a profile section is editing, if anything. After a save, the form stays
 * open and locked until the page has reloaded the saved profile.
 */
export function useCandidateProfileEditing<TTarget>() {
  const router = useRouter();
  const [editingTarget, setEditingTarget] = useState<TTarget | null>(null);
  const [isRefreshing, startRefresh] = useTransition();

  const finishSaving = () =>
    startRefresh(() => {
      setEditingTarget(null);
      router.refresh();
    });

  return {
    editingTarget,
    setEditingTarget,
    formProps: {
      isRefreshing,
      onCancel: () => setEditingTarget(null),
      onSaved: finishSaving,
    },
  };
}
