import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { TextResult } from "pdf-parse";

export default async function testSplitter(documents: any) {
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200
    })

    const chunks = await splitter.splitDocuments(documents)
    return chunks
}

