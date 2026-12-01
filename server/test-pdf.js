
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

async function testPDFs() {
  const folder = path.join(__dirname, "../backend/uploads/resumes");

  const files = fs.readdirSync(folder)
    .filter(name => name.toLowerCase().endsWith(".pdf"))
    .sort((a, b) =>
      fs.statSync(path.join(folder, b)).mtimeMs -
      fs.statSync(path.join(folder, a)).mtimeMs
    );

  for (const name of files) {
    const filePath = path.join(folder, name);
    const parser = new PDFParse({ data: fs.readFileSync(filePath) });

    try {
      const result = await parser.getText();
      const length = result.text.trim().length;

      console.log(name, "| Characters:", length);

      if (length >= 30) {
        console.log("\nFOUND READABLE PDF:", filePath);
        break;
      }
    } catch (error) {
      console.log(name, "| Error:", error.message);
    } finally {
      await parser.destroy();
    }
  }
}

testPDFs().catch(error => console.error(error.message));
