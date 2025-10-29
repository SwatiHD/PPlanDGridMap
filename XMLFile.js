function XMLFile() {
  var convert = require("xml-js");
  var xml = require("fs").readFileSync("./JSON.xml", {
    encoding: "utf8",
    flag: "r",
  });
  console.log(xml);
  var xmlData = convert.xml2json(xml, {
    compact: true,
    space: 4,
  });
  console.log("data:", xmlData);
}
XMLFile();




