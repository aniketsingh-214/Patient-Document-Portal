const Document = require("../models/Document");
const fs = require("fs");

exports.uploadDocument = async (req, res) => {
  const file = req.file;

  const doc = new Document({
    filename: file.originalname,
    filepath: file.path,
    filesize: file.size
  });

  await doc.save();
  res.json({ message: "File uploaded successfully" });
};

exports.getDocuments = async (req, res) => {
  const docs = await Document.find();
  res.json(docs);
};

exports.downloadDocument = async (req, res) => {
  const doc = await Document.findById(req.params.id);
  res.download(doc.filepath, doc.filename);
};

exports.deleteDocument = async (req, res) => {
  const doc = await Document.findById(req.params.id);

  fs.unlinkSync(doc.filepath);
  await doc.deleteOne();

  res.json({ message: "Deleted successfully" });
};
