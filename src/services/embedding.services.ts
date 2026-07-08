import { OllamaEmbeddings } from "@langchain/ollama";
import { qdrant } from "../config/qdrant.config.js";

export const embeddings = new OllamaEmbeddings({
    model: "nomic-embed-text"
});

export default async function embeddingChunks(chunks: any) {
    const embeddings = new OllamaEmbeddings({
        model: "nomic-embed-text"
    });

    const vectors = await embeddings.embedDocuments(
        chunks.map((chunk: any) => chunk.pageContent)
    );

    // return vectors;

    const points = chunks.map((chunk: any, index: number) => ({
        id: index + 1,
        vector: vectors[index],
        payload: {
            text: chunk.pageContent,
            ...chunk.metadata,
        }
    }))

    await qdrant.createCollection("pdf_documents", {
        vectors: {
            size: vectors[0].length,
            distance: "Cosine",
        },
    });

    await qdrant.upsert("pdf_documents", {
        wait: true,
        points
    })

}


