import React from "react";
import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import axios from "axios";
import { Grid } from "wx-react-grid";
import { Willow } from "wx-react-grid";
import "wx-react-grid/dist/grid.css";
import { useLocation } from "react-router-dom";
import ReactDOM from "react-dom/client";
import FileLoader from "./FileLoader";
function DataGridComponent() {
  const location = useLocation();
  const [colDataGantt, setColDataGantt] = useState([]);
  var [templatesData, setTemplatesData] = useState([]);
  const scales = [
    { unit: "year", step: 1, format: "yyyy" },
    { unit: "month", step: 1, format: "MMMM" },
    { unit: "day", step: 1, format: "d" },
  ];
  useEffect(() => {
    console.log("useeffect running....");

    const fetchItems = async () => {
      const params = new URLSearchParams(location.search);
      const t = params.get("t");
      if (!t) return;

      const response = await axios.get("common/data.json");
      const keybase = `template${t}`;
      const found = response.data.find((obj) => obj.template === keybase);

      if (!found) {
        // console.warn("No template found for", keybase);
        return;
      }
      const taskObj = found.tasks || [];
      const colObj = found.columns || [];

      setTemplatesData(taskObj);
      setColDataGantt(colObj);
    };
    fetchItems();
  }, [location.search]);

  // const safeTask = (task) => {
  //   // ensure start and end are valid Dates
  //   const start = task.start ? new Date(task.start) : new Date();
  //   const end = task.end ? new Date(task.end) : new Date();

  //   return {
  //     ...task,
  //     start,
  //     end,
  //   };
  // };

  // const mergeById = (prev, next, key = "id") => {
  //   const lookup = prev.reduce((acc, item) => {
  //     acc[item[key]] = item;
  //     return acc;
  //   }, {});

  //   next.map((item) => {
  //     const safeItem = item;
  //     lookup[item[key]] = safeItem;
  //     return safeItem;
  //   });

  //   return Object.keys(lookup).map((k) => lookup[k]);
  // };

  const mergeGanttTasks = (prevTasks, newTasks, key = "id") => {
    const existingIds = new Set(prevTasks.map((t) => t[key]));

    // remove duplicate tasks
    return [...prevTasks, ...newTasks.filter((t) => !existingIds.has(t[key]))];
  };

  const mergeGanttColumns = (prevCols, newCols, key = "id") => {
    const existingIds = new Set(prevCols.map((c) => c[key]));

    // remove duplicate cols
    return [...prevCols, ...newCols.filter((c) => !existingIds.has(c[key]))];
  };
  const mergeTemplate = (uploadedTemplates) => {
    console.log(" Uploaded file content:", uploadedTemplates);

    const params = new URLSearchParams(location.search);
    const t = params.get("t");
    const templateKey = `template${t}`;

    const found = uploadedTemplates.find((obj) => obj.template === templateKey);

    if (!found) {
      console.warn(`No matching template found for ${templateKey}`);
      return;
    }

    console.log("Found uploaded template:", found);

    setTemplatesData((prev) => mergeGanttTasks(prev, found.tasks));
    setColDataGantt((prev) => mergeGanttColumns(prev, found.columns));
    //   setEditPopUp((prev) => mergeById(prev, found.editorShape || [], "key"));

    console.log("Merge done!");
  };

  const params = new URLSearchParams(location.search);
  const t = params.get("t");
  const templateKey = `template${t}`;

  return (
    <div class="wx-willow-theme">
      {templatesData.length > 0 && (
        <FileLoader templateKey={templateKey} onMerge={mergeTemplate} />
      )}
      <Grid data={templatesData} columns={colDataGantt} scales={scales} />
    </div>
  );
}

export default DataGridComponent;
