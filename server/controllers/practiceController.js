
function success(message, output = "", columns = null, rows = null) {
  const result = {
    success: true,
    message,
    output,
  };

  if (columns !== null) result.columns = columns;
  if (rows !== null) result.rows = rows;

  return result;
}

function failure(message) {
  return {
    success: false,
    message,
    output: "",
  };
}

exports.runPractice = async (req, res) => {
  try {
    const { skill, code } = req.body;

    if (!skill || typeof skill !== "string") {
      return res.status(400).json(failure("Please provide a valid skill."));
    }

    if (typeof code !== "string" || !code.trim()) {
      return res.status(200).json(
        failure("Write your code or query before running the practice.")
      );
    }

    const normalizedSkill = skill.toLowerCase().trim();
    const normalizedCode = code.toLowerCase();
    const cleanCode = code.trim();

    let result;

    if (["python", "python3"].includes(normalizedSkill)) {
      result = cleanCode.includes("print")
        ? success("Python practice completed successfully.", "Python code accepted successfully.")
        : failure("Your Python practice should contain print().");
    }

    else if (["javascript", "js"].includes(normalizedSkill)) {
      result = ["const", "let", "var"].some(word => cleanCode.includes(word))
        ? success("JavaScript practice completed successfully.", "JavaScript code accepted successfully.")
        : failure("Use const, let, or var in your JavaScript practice.");
    }

    else if (normalizedSkill === "java") {
      result = cleanCode.includes("class") && cleanCode.includes("System.out.println")
        ? success("Java practice completed successfully.", "Java code accepted successfully.")
        : failure("Your Java practice should contain a class and System.out.println().");
    }

    else if (normalizedSkill === "sql") {
      if (!normalizedCode.includes("select")) {
        result = failure("Your SQL practice should contain a SELECT query.");
      } else if (!normalizedCode.includes("from")) {
        result = failure("Your SQL query should contain a FROM clause.");
      } else if (normalizedCode.includes("join")) {
        result = success(
          "SQL JOIN practice completed successfully.",
          "JOIN query structure accepted successfully.",
          ["name", "product"],
          [
            ["Ajay", "Laptop"],
            ["Rahul", "Keyboard"],
            ["Priya", "Monitor"],
          ]
        );
      } else {
        result = success(
          "SQL practice completed successfully.",
          "Query executed successfully.",
          ["id", "name", "email"],
          [
            [1, "Ajay", "ajay@example.com"],
            [2, "Rahul", "rahul@example.com"],
            [3, "Priya", "priya@example.com"],
          ]
        );
      }
    }

    else if (normalizedSkill === "react") {
      result = cleanCode.includes("function") && cleanCode.includes("return")
        ? success("React practice completed successfully.", "React component structure accepted successfully.")
        : failure("Create a React component using a function and return.");
    }

    else if (["node", "nodejs", "node.js"].includes(normalizedSkill)) {
      result = normalizedCode.includes("express")
        ? normalizedCode.includes("app.get")
          ? success("Node.js practice completed successfully.", "Express API structure accepted successfully.")
          : failure("Create an Express server with an app.get() endpoint.")
        : failure("Use Express in your Node.js practice.");
    }

    else if (["mongodb", "mongo"].includes(normalizedSkill)) {
      result = normalizedCode.includes("db.")
        ? normalizedCode.includes("find")
          ? success(
              "MongoDB practice completed successfully.",
              "MongoDB query structure accepted successfully.",
              ["_id", "name", "email"],
              [
                ["101", "Ajay", "ajay@example.com"],
                ["102", "Rahul", "rahul@example.com"],
                ["103", "Priya", "priya@example.com"],
              ]
            )
          : failure("Use a MongoDB find() query.")
        : failure("Use a MongoDB database or collection with db.");
    }

    else if (normalizedSkill === "html") {
      result = normalizedCode.includes("<h1")
        ? normalizedCode.includes("<p")
          ? success("HTML practice completed successfully.", "HTML structure accepted successfully.")
          : failure("Add an HTML paragraph using p.")
        : failure("Add an HTML heading using h1.");
    }

    else if (normalizedSkill === "css") {
      result = cleanCode.includes("{") && cleanCode.includes("}")
        ? success("CSS practice completed successfully.", "CSS structure accepted successfully.")
        : failure("Add a CSS selector with a declaration block.");
    }

    else if (["git", "github"].includes(normalizedSkill)) {
      result = normalizedCode.includes("git")
        ? normalizedCode.includes("commit")
          ? success("Git practice completed successfully.", "Git workflow accepted successfully.")
          : failure("Create a Git commit using git commit.")
        : failure("Use Git commands in your practice.");
    }

    else if (["typescript", "ts"].includes(normalizedSkill)) {
      result = normalizedCode.includes("interface")
        ? normalizedCode.includes("const")
          ? success("TypeScript practice completed successfully.", "TypeScript structure accepted successfully.")
          : failure("Create a typed object using const.")
        : failure("Create a TypeScript interface.");
    }

    else if (["machine learning", "ml"].includes(normalizedSkill)) {
      result = normalizedCode.includes("train_test_split")
        ? normalizedCode.includes(".fit")
          ? success("Machine Learning practice completed successfully.", "Machine Learning workflow accepted successfully.")
          : failure("Train your model using model.fit().")
        : failure("Use train_test_split in your Machine Learning practice.");
    }

    else if (["artificial intelligence", "ai"].includes(normalizedSkill)) {
      result = normalizedCode.includes("input")
        ? success("AI practice completed successfully.", "AI practice structure accepted successfully.")
        : failure("Process user input in your AI practice.");
    }

    else {
      result = success(
        `${skill} practice submitted successfully.`,
        `${skill} practice received by CareerPilot.`
      );
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error("Practice error:", error.message);

    return res.status(500).json(
      failure("Practice could not be processed. Please try again.")
    );
  }
};

