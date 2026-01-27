const graphService = require("../services/graph.service");

exports.getGraph = async (req, res) => {
  const userId = req.user.userId;
  const graph = await graphService.getGraph(userId);
  res.json(graph);
};

