"use client";

import { useEffect, useState } from "react";
import { CompanyDocument } from "@/types/document";

export default function IngestPage() {
  const [documents, setDocuments] = useState<CompanyDocument[]>([]);
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDocuments() {
      const response = await fetch("/api/documents");
      const data = await response.json();

      setDocuments(data.documents);
      setSelectedDocs(data.documents.map((doc: CompanyDocument) => doc.name));
      setLoading(false);
    }

    fetchDocuments();
  }, []);

  function toggleDocument(name: string) {
    setSelectedDocs((current) =>
      current.includes(name)
        ? current.filter((docName) => docName !== name)
        : [...current, name]
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-sm font-medium text-cyan-300">
            Step 1: Document Ingestion
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Select company documents
          </h1>

          <p className="mt-4 max-w-2xl text-slate-400">
            AgentLayer starts by ingesting messy company information. For this
            MVP, we are using sample documents from a fake B2B SaaS company
            called ClearDesk AI.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-slate-300">
            Loading sample documents...
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div>
                <p className="font-semibold">
                  {selectedDocs.length} documents selected
                </p>
                <p className="text-sm text-slate-400">
                  These documents will be used to generate the Agent Card.
                </p>
              </div>

              <button
                className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                onClick={() => {
                  alert("Next step: generate the Agent Card from these docs.");
                }}
              >
                Generate Agent Card
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {documents.map((doc) => {
                const selected = selectedDocs.includes(doc.name);

                return (
                  <button
                    key={doc.name}
                    onClick={() => toggleDocument(doc.name)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      selected
                        ? "border-cyan-400 bg-cyan-400/10"
                        : "border-slate-800 bg-slate-900 hover:border-slate-600"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h2 className="text-lg font-semibold">{doc.name}</h2>

                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          selected
                            ? "bg-cyan-400 text-slate-950"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {selected ? "Selected" : "Not selected"}
                      </span>
                    </div>

                    <pre className="max-h-80 overflow-hidden whitespace-pre-wrap text-sm leading-6 text-slate-400">
                      {doc.content}
                    </pre>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
}