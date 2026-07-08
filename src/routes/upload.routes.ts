import { Router } from "express";
import upload from "../config/multer.config.js";
import { uploadPdf } from "../controller/upload.controller.js";

const router = Router();

router.post(
  "/uploads",
  upload.single("pdf"),
  uploadPdf
);

export default router;