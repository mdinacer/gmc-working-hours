const path = require("path");
const express = require("express");
const workingHours = require("./middleware/workingHours");
const pageRoutes = require("./routes/pages");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static assets before checking hours so the closed page still loads CSS.
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.use(workingHours);
app.use("/", pageRoutes);

app.use((req, res) => {
  res.status(404).render("404", {
    title: "Page Not Found",
    activePage: "",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
