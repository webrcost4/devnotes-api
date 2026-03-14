import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "../config/swagger";
import healthRoutes from "./health.routes";
import noteRoutes from "./note.routes";

const Router = express();

Router.use(express.json());

// Route groups keep the API entry points easy to find.
Router.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
Router.use("/health", healthRoutes);
Router.use("/notes", noteRoutes);

export default Router;
