const Category = require("../models/category.model");

// Get all
exports.findAll = (req, res) => {
  Category.getAll((err, data) => {
    if (err) {
      res.status(500).send({ message: err.message });
      return;
    }
    res.send(data);
  });
};

// Create
exports.create = (req, res) => {
  if (!req.body.cat_name) {
    res.status(400).send({ message: "Category name cannot be empty!" });
    return;
  }

  const newCategory = new Category({
    cat_name: req.body.cat_name,
  });

  Category.create(newCategory, (err, data) => {
    if (err) {
      res.status(500).send({ message: err.message });
      return;
    }
    res.status(201).send(data);
  });
};

// Update
exports.update = (req, res) => {
  if (!req.body) {
    res.status(400).send({ message: "Data cannot be empty!" });
    return;
  }

  Category.updateById(req.params.id, req.body, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({
          message: `Category with id ${req.params.id} not found.`,
        });
      } else {
        res.status(500).send({
          message: "Error updating category " + req.params.id,
        });
      }
      return;
    }
    res.send(data);
  });
};

// Delete (soft delete)
exports.delete = (req, res) => {
  Category.remove(req.params.id, (err, data) => {
    if (err) {
      if (err.kind === "not_found") {
        res.status(404).send({
          message: `Category with id ${req.params.id} not found.`,
        });
      } else {
        res.status(500).send({
          message: "Could not delete category " + req.params.id,
        });
      }
      return;
    }

    res.send({ message: "Category deleted successfully!" });
  });
};