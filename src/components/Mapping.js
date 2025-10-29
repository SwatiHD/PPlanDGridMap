import React, { useState, useEffect } from "react";
import axios from "axios";
function Mapping() {
  const [predefinedCols, setPredefinedColsData] = useState([]);
  const [actcolumns, setActColumns] = useState([]);

  useEffect(() => {
    // Fetch map.json
    const fetchItems = async () => {
      try {
        const response = await axios.get("data/map.json");
        const rows = response.data[0].columns;
        setPredefinedColsData(rows);
      } catch (err) {
        console.error("Error fetching map.json:", err);
      }
    };

    // Fetch actions.json
    const getActions = async () => {
      try {
        const response = await axios.get("data/action.json");
        const actrows = response.data[0].actions;
        setActColumns(actrows);
      } catch (err) {
        console.error("Error fetching action.json:", err);
      }
    };

    fetchItems();
    getActions();
  }, []);

  // Headers from predefinedCols
  const headers =
    predefinedCols.length > 0 ? Object.keys(predefinedCols[0]) : [];
  if (actcolumns.length > 0) {
    headers.push(actcolumns[0].label); // dynamic header
  }
  return (
    <div className="div">
      <table
        border="1px solid black"
        cellPadding="8"
        className="table-container"
      >
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {predefinedCols.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {Object.keys(row).map((header) => (
                <td key={header}>{row[header]}</td>
              ))}

              <td>
                {actcolumns[rowIndex] ? (
                  <select>
                    {actcolumns[rowIndex].options.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Mapping;
