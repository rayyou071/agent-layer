import fs from "fs";
import path from "path";
import { CompanyDocument } from "@/types/document";

const SAMPLE_DOCS_DIR = path.join(process.cwd(), "sample-docs");

export function loadSampleDocuments(): CompanyDocument[] {
  const files = fs
    .readdirSync(SAMPLE_DOCS_DIR)
    .filter((file) => file.endsWith(".md"));

  return files.map((file) => {
    const fullPath = path.join(SAMPLE_DOCS_DIR, file);
    const content = fs.readFileSync(fullPath, "utf-8");

    return {
      name: file,
      content,
    };
  });
}