import { Document } from "@langchain/core/documents";
import { PDFParse } from "pdf-parse";

export default async function parsePdf(path: string) {
    const parser = new PDFParse({ url: path });
    const result = await parser.getText();

    const docs = [
        new Document({
            pageContent: result.text,
            metadata: {
                source: path,
            },
        }),
    ];

    return docs;
}


