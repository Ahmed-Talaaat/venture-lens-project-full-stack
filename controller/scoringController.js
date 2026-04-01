const { calculateIRI } = require("../services/scoringServices");

const getProjectScore = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await calculateIRI(id);

    res.status(200).json({
      message: "Project IRI calculated successfully",
      data: result
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to calculate IRI",
      error: error.message
    });
  }
};

module.exports = { getProjectScore };