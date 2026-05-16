import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Pipeline Parsing
  app.post("/pipelines/parse", (req, res) => {
    const { nodes, edges } = req.body;

    if (!nodes || !edges) {
      return res.status(400).json({ error: "Invalid pipeline data" });
    }

    const num_nodes = nodes.length;
    const num_edges = edges.length;

    // Cycle detection using DFS
    const adjList: Record<string, string[]> = {};
    nodes.forEach((node: any) => {
      adjList[node.id] = [];
    });
    edges.forEach((edge: any) => {
      if (adjList[edge.source]) {
        adjList[edge.source].push(edge.target);
      }
    });

    const hasCycle = () => {
      const visited = new Set<string>();
      const recStack = new Set<string>();

      const dfs = (u: string) => {
        visited.add(u);
        recStack.add(u);

        for (const v of adjList[u] || []) {
          if (!visited.has(v)) {
            if (dfs(v)) return true;
          } else if (recStack.has(v)) {
            return true;
          }
        }

        recStack.delete(u);
        return false;
      };

      for (const node of nodes) {
        if (!visited.has(node.id)) {
          if (dfs(node.id)) return true;
        }
      }
      return false;
    };

    const is_dag = !hasCycle();

    res.json({
      num_nodes,
      num_edges,
      is_dag,
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
