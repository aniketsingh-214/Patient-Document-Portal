const express = require("express");
const multer = require("multer");
const router = express.Router();
const {
  uploadDocument,
  getDocuments,
  downloadDocument,
  deleteDocument
} = require("../controllers/documentController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new Error("Only PDF allowed"));
};

const upload = multer({ storage, fileFilter });

router.post("/upload", upload.single("file"), uploadDocument);
router.get("/", getDocuments);
router.get("/:id", downloadDocument);
router.delete("/:id", deleteDocument);

module.exports = router;
