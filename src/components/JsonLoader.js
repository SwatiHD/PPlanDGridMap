import React from "react";
import { Uploader } from "uploader";
import { UploadButton } from "react-uploader";

const uploader = Uploader({ apiKey: "free" });

const JsonLoader = ({ templateKey, onMerge }) => {
  console.log("Json Loader called");

  const handleUpload = async (files) => {
    console.log("handle upload called");
    if (!files || !files.length) return;
    const file = files[0];

    const ext = file.originalFile.originalFileName
      .split(".")
      .pop()
      .toLowerCase();
    if (!["json", "csv", "xml"].includes(ext)) {
      alert("Only JSON, CSV, or XML files are allowed.");
      return;
    }
    const text = await fetch(file.fileUrl).then((res) => res.text());

    try {
      let jsonData;
      if (ext === "json") {
        jsonData = JSON.parse(text);
      } else if (ext === "csv") {
        jsonData = text.split("\n").map((row) => row.split(","));
      } else if (ext === "xml") {
        jsonData = new DOMParser().parseFromString(text, "application/xml");
      }

      onMerge(jsonData);
    } catch (err) {
      console.error("Invalid JSON uploaded:", err);
    }
  };

  return (
    <UploadButton
      uploader={uploader}
      options={{ multi: false }}
      onComplete={handleUpload}
    >
      {({ onClick }) => <button onClick={onClick}>Upload JSON</button>}
    </UploadButton>
  );
};

export default JsonLoader;
