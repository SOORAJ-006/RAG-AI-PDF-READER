import { WebSocket } from "ws";
import { qdrant } from "../../config/qdrant.config.js";
import { embeddings } from "../../services/embedding.services.js"
import { ChatOllama } from "@langchain/ollama";

const llm = new ChatOllama({
    model: "qwen3:8b",
});

export default async function chatResponse(question: string, ws: WebSocket) {
    try {
        const queryVector = await embeddings.embedQuery(question);

        ws.send(JSON.stringify({
            success: "pending",
            message: "Searching in Qdrant..."
        }));

        const searchResults = await qdrant.query('pdf_documents', {
            query: queryVector,
            limit: 5,
            with_payload: true
        })

        const context = searchResults.points
            .map((point: any) => point.payload?.text)
            .join("\n\n");

        const promt = `You are an AI assistant.
        Answer ONLY using the context below.
        If the answer is not present in the context, say:
        "I couldn't find this information in the uploaded document."
        Context:${context}
        Question:${question}`

        ws.send(JSON.stringify({
            success: "pending",
            message: "Creating an answer..."
        }));

        console.log("Calling Ollama...");
        const response = await llm.invoke(promt);

        return response.content;

    } catch (error: any) {
        throw new Error(error.message)
    }
}