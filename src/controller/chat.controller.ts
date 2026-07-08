import { Request, Response } from "express";
import { embeddings } from "../services/embedding.services.js";
import { qdrant } from "../config/qdrant.config.js";

import { ChatOllama } from "@langchain/ollama";

const llm = new ChatOllama({
    model: "qwen3:8b",
});

const chatReply = async (req: Request, res: Response) => {
    try {
        const { question } = req.body;
        const queryVector = await embeddings.embedQuery(question);

        console.log("queryVector : " , queryVector)


        const searchResults: any = await qdrant.query('pdf_documents', {
            query: queryVector,
            limit: 5,
            with_payload: true
        })

        console.dir(searchResults, { depth: null });

        const context = searchResults.points
            .map((point: any) => point.payload?.text)
            .join("\n\n");

        console.log("context : " , context)

        const promt = `You are an AI assistant.

                        Answer ONLY using the context below.

                        If the answer is not present in the context, say:
                        "I couldn't find this information in the uploaded document."

                        Context:

                        ${context}

                        Question:

                        ${question}`

        const response = await llm.invoke(promt);

        return res.status(200).json({
            message: response.content
        })

    } catch (error: any) {
        res.status(500).json({
            error: error.message,
            message: "Internal Sever Error"
        })
    }
}

export { chatReply }