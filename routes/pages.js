const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.render("home", {
    title: "Home",
    activePage: "home",
  });
});

router.get("/services", (req, res) => {
  res.render("services", {
    title: "Our Services",
    activePage: "services",
  });
});

router.get("/contact", (req, res) => {
  res.render("contact", {
    title: "Contact us",
    activePage: "contact",
    submitted: false,
    error: null,
    formData: {},
  });
});

router.post("/contact", (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const topic = (req.body.topic || "").trim();
  const message = (req.body.message || "").trim();

  if (!name || !email || !message) {
    return res.status(400).render("contact", {
      title: "Contact us",
      activePage: "contact",
      submitted: false,
      error: "Please fill in your name, email, and message.",
      formData: { name, email, topic, message },
    });
  }

  return res.render("contact", {
    title: "Contact us",
    activePage: "contact",
    submitted: true,
    error: null,
    formData: { name, email, topic, message },
  });
});

module.exports = router;
