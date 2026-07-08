import { Request, Response } from "express";
import parsePdf from "../services/pdf.services.js";
import { TextSplitter } from "@langchain/textsplitters";
import testSplitter from "../services/textSplitter.services.js";
import embeddingChunks from "../services/embedding.services.js";

export const uploadPdf = async (req: Request, res: Response) => {
  console.log(req.file);

  const path = `uploads/${req.file?.filename}`;
  if(!path)
    return res.status(400).json({success: true, message: "path is not defined"})

  const parsedResult = await parsePdf(path);
  const chunkedData = await testSplitter(parsedResult);
  await embeddingChunks(chunkedData);

  res.status(200).json({
    success: true,
    file: req.file,
  });
};