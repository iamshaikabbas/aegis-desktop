export interface KnowledgeFile {
  id: string;

  filename: string;

  chunks: number;

  uploadedAt: string;
}

export interface KnowledgeStats {
  documents: number;
}