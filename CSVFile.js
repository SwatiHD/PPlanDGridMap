function CSVFile() {
  const CSVToJSON = require("csvtojson");
  const fs = require("fs");

  // convert users.csv file to JSON array
  CSVToJSON()
    .fromFile("JSON.csv")
    .then((users) => {
      // users is a JSON array
      // log the JSON array
      allusers = users;
      // Write JSON array to a file
      fs.writeFile("users.json", users.toJson(), (err) => {
        if (err) {
          throw err;
        }
        console.log("JSON array is saved.");
        console.log("all:");
      });
    })
    .catch((err) => {
      // log error if any
      console.log(err);
    });
}
CSVFile();
