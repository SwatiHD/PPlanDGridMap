import React from "react";
import Papa from "papaparse";
import "wx-react-grid/dist/grid.css";
const FileLoader = ({ onMerge }) => {
  const handleFile = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const ext = file.name.split(".").pop().toLowerCase();
    const text = await file.text();

    try {
      let parsedData;
      if (ext === "json") {
        parsedData = JSON.parse(text);
      } else if (ext === "csv") {
        parsedData = Papa.parse(text, { header: true }).data;
        // const CSVToJSON = require("csvtojson");
        // const fs = require("fs");

        // // convert users.csv file to JSON array
        // CSVToJSON()
        //   .fromFile("JSON.csv")
        //   .then((users) => {
        //     // users is a JSON array
        //     // log the JSON array
        //     // Write JSON array to a file
        //     fs.writeFile("users.json", users.toJson(), (err) => {
        //       if (err) {
        //         throw err;
        //       }
        //       console.log("JSON array is saved.");
        //       console.log("all:");
        //       return users;
        //     });
        //   })
        //   .catch((err) => {
        //     // log error if any
        //     console.log(err);
        //   });
      } else if (ext === "xml") {
        parsedData = new DOMParser().parseFromString(text, "application/xml");
      } else {
        alert("Only JSON, CSV, or XML files allowed.");
        return;
      }

      onMerge(parsedData); // pass parsed content to parent
    } catch (err) {
      alert("Failed to parse file");
    }
  };
  return (
    <div>
      <label class="custom-file-upload">
        Upload File
        <input type="file" accept=".json,.csv,.xml" onChange={handleFile} />
      </label>
    </div>
  );
};

export default FileLoader;
