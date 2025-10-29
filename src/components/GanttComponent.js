import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import ReactDOM from "react-dom/client";
import moment from "moment";
// import columns from "../columns/columns.json";
import axios from "axios";
import { Contextbutton, Gantt, Willow, Toolbar } from "wx-react-gantt";
import { useLocation } from "react-router-dom";
import { BrowserRouter, Routes, Router, Route } from "react-router-dom";
import "wx-react-gantt/dist/gantt.css";
import JsonLoader from "./JsonLoader";

const GanttComponent = () => {
  const location = useLocation();

  // const columnsId = queryParams.get("c");
  const [tasks, setTasks] = useState([]);
  const [columns, setcolumns] = useState([]);
  const [Links, setLinks] = useState([]);
  const [colDataGantt, setColDataGantt] = useState([]);
  var [templatesData, setTemplatesData] = useState([]);
  const [editPopUp, setEditPopUp] = useState([]);
  const apiRef = useRef(null);
  const [fileUpdate, setFileUpdate] = useState([]);
  const validationMap = {
    numeric: (val) => {
      if (val === "" || val == null) return true; // allow empty
      return /^\d+$/.test(String(val)); // only digits
    },
  };
  //-----------------------------Initial------------------------------//
  // const handleUpdateTask = useCallback(({ id, task }) => {
  //   const updatedTask = { ...task };
  //   // Update local state
  //   setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
  // }, []);

  // Initialize API and attach listener
  // const initGantt = (api) => {
  //   apiRef.current = api;
  //   api.on("update-task", ({ id, tsk }) => {
  //     handleUpdateTask({ id, tsk });
  //   });
  // };
  //-----------------------------------------------------------------------//

  //-------------------------------working but error with + action------------------//
  // 🔹 helper to recalc plandays
  // function recalcPlannedDays(task) {
  //   if (task.start && task.end) {
  //     const startDate = moment(
  //       task.start,
  //       task.start instanceof Date ? undefined : "YYYY-MM-DD"
  //     );
  //     const endDate = moment(
  //       task.end,
  //       task.end instanceof Date ? undefined : "YYYY-MM-DD"
  //     );

  //     if (startDate.isValid() && endDate.isValid()) {
  //       return {
  //         ...task,
  //         start: startDate.toDate(),
  //         end: endDate.toDate(),
  //         plandays: endDate.diff(startDate, "days") + 1, // inclusive
  //       };
  //     }
  //   }
  //   return { ...task, plandays: 0 };
  // }

  // // 🔹 fired when gantt updates a task
  // const handleUpdateTask = ({ id, task }) => {
  //   console.log("update-task fired:", id, task);

  //   const updatedTask = recalcPlannedDays(task);

  //   // update local state (so React UI re-renders)
  //   setTemplatesData((prev) =>
  //     prev.map((t) => (t.id === id ? updatedTask : t))
  //   );
  // };

  // // 🔹 init function for gantt
  // const initGantt = (api) => {
  //   console.log("initGantt entered");
  //   apiRef.current = api;

  //   // subscribe to update-task event
  //   api.on("update-task", ({ id, task }) => {
  //     handleUpdateTask({ id, task });
  //   });
  // };

  // const updatedTask = (task) => {
  //   return task.map((t) => ({
  //     ...t,
  //     start: new Date(t.start),
  //     end: new Date(t.end),
  //   }));
  // };
  //------------------------------------------------------------------------//

  //----------------------for budgetvalue input--------------------------//
  // const validationMap = {
  //   numeric: (val) => {
  //     if (val === "" || val == null) return true; // allow empty
  //     return /^\d+$/.test(String(val)); // only digits
  //   },
  // };

  //------------------------------------working--------------------------------//
  const handleUpdateTask = useCallback(({ id, task }) => {
    const updatedTask = { ...task };
    // Update local state
    setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
  }, []);

  //Initialize API and attach listener
  const initGantt = (api) => {
    apiRef.current = api;
    api.on("update-task", ({ id, tsk }) => {
      handleUpdateTask({ id, tsk });
    });
  };
  useEffect(() => {
    console.log("useeffect running....");

    const fetchItems = async () => {
      const params = new URLSearchParams(location.search);
      const t = params.get("t");
      if (!t) return;

      const response = await axios.get("/data/templates.json");
      const keybase = `template${t}`;
      const found = response.data.find((obj) => obj.template === keybase);

      if (!found) {
        console.warn("No template found for", keybase);
        return;
      }

      // const taskObj = (found.tasks || []).map(recalcPlannedDays);
      const taskObj = found.tasks || [];
      const colObj = found.columns || [];
      const editObj = found.editorShape || [];

      setTemplatesData(taskObj);
      setColDataGantt(colObj);
      setEditPopUp(editObj);
    };
    fetchItems();
  }, [location.search]);
  const safeTask = (task) => {
    // ensure start and end are valid Dates
    const start = task.start ? new Date(task.start) : new Date();
    const end = task.end ? new Date(task.end) : new Date();

    return {
      ...task,
      start,
      end,
    };
  };

  const mergeById = (prev, next, key = "id") => {
    const lookup = prev.reduce((acc, item) => {
      acc[item[key]] = item;
      return acc;
    }, {});

    next.map((item) => {
      const safeItem = key === "id" ? safeTask(item) : item;
      lookup[item[key]] = safeItem;
      return safeItem;
    });

    return Object.keys(lookup).map((k) => lookup[k]);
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

    setTemplatesData((prev) => mergeById(prev, found.tasks || [], "id"));
    setColDataGantt((prev) => mergeById(prev, found.columns || [], "id"));
    setEditPopUp((prev) => mergeById(prev, found.editorShape || [], "key"));

    console.log("Merge done!");
  };

  const params = new URLSearchParams(location.search);
  const t = params.get("t");
  const templateKey = `template${t}`;

  const scales = [
    { unit: "year", step: 1, format: "yyyy" },
    { unit: "month", step: 1, format: "MMMM" },
    { unit: "day", step: 1, format: "d" },
  ];

  return (
    <div>
      <Willow>
        {templatesData.length > 0 && (
          <JsonLoader templateKey={templateKey} onMerge={mergeTemplate} />
        )}
        {/* {templatesData && templatesData.length > 0 && (
          <div
            style={{
              marginBottom: "10px",
              alignItems: "center",
              marginTop: "30px",
            }}
          >
            <label>
              Upload CSV:
              <input type="file" accept=".json" onChange={handleFileSelect} />
            </label>
          </div>
        )} */}
        <Gantt
          apiRef={apiRef}
          init={initGantt}
          tasks={templatesData}
          columns={colDataGantt}
          scales={scales}
          Links={Links}
          editorShape={editPopUp}
        />
      </Willow>
    </div>
  );
};
export default GanttComponent;
