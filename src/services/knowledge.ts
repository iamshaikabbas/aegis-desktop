import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1/knowledge",
});

export async function uploadDocument(
  file: File,
) {
  const form = new FormData();

  form.append("file", file);

  const { data } = await api.post(
    "/upload",
    form,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return data;
}

export async function getKnowledgeStats() {
  const { data } = await api.get(
    "/stats",
  );

  return data;
}

export async function clearKnowledge() {
  return api.delete("/clear");
}