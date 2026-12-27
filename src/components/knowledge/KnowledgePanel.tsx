import { useEffect, useState } from "react";

import UploadDropzone from "./UploadDropzone";
import KnowledgeStats from "./KnowledgeStats";

import {
  getKnowledgeStats,
  uploadDocument,
} from "../../services/knowledge";

export default function KnowledgePanel() {
  const [documents, setDocuments] =
    useState(0);

  async function refresh() {
    const stats =
      await getKnowledgeStats();

    setDocuments(stats.documents);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function upload(file: File) {
    await uploadDocument(file);

    await refresh();
  }

  return (
    <div className="space-y-6 p-6">
      <KnowledgeStats
        documents={documents}
      />

      <UploadDropzone
        onSelect={upload}
      />
    </div>
  );
}