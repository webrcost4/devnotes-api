import swaggerJsdoc from "swagger-jsdoc";

// Esta configuracao centraliza os metadados da documentacao da API.
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "DevNotes API",
      version: "1.0.0",
      description:
        "API REST simples para salvar notas tecnicas pessoais de desenvolvedores.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local",
      },
    ],
    components: {
      schemas: {
        Note: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "67d47c5a01d23f1c9d9a1234",
            },
            title: {
              type: "string",
              example: "Dicas de Express",
            },
            content: {
              type: "string",
              example: "Usar middlewares ajuda a manter o fluxo limpo.",
            },
            tags: {
              type: "array",
              items: {
                type: "string",
              },
              example: ["express", "node"],
            },
            createdAt: {
              type: "string",
              format: "date-time",
              example: "2026-03-14T10:00:00.000Z",
            },
          },
        },
        NoteInput: {
          type: "object",
          required: ["title", "content"],
          properties: {
            title: {
              type: "string",
              example: "Resumo sobre MongoDB",
            },
            content: {
              type: "string",
              example: "Colecoes armazenam documentos no banco.",
            },
            tags: {
              type: "array",
              items: {
                type: "string",
              },
              example: ["mongodb", "backend"],
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Note not found",
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
});

export default swaggerSpec;
