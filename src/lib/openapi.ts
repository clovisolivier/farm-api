export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Farm API",
    version: "1.0.0",
    description: "Farm → Barn → Cow (in-memory)",
  },
  servers: [{ url: "http://localhost:3001" }],
  paths: {
    "/api/health": {
      get: { summary: "Healthcheck", responses: { "200": { description: "OK" } } },
    },
    "/api/farms": {
      get: { summary: "List farms", responses: { "200": { description: "OK" } } },
      post: {
        summary: "Create a farm",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name"],
                properties: { name: { type: "string", minLength: 2 } },
              },
            },
          },
        },
        responses: {
          "201": { description: "Created" },
          "400": { description: "Validation error" },
        },
      },
    },
    "/api/farms/{farmId}/barns": {
      post: {
        summary: "Create a barn in a farm",
        parameters: [{ name: "farmId", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name"],
                properties: { name: { type: "string", minLength: 2 } },
              },
            },
          },
        },
        responses: { "201": { description: "Created" }, "404": { description: "Farm not found" } },
      },
    },
    "/api/barns/{barnId}/cows": {
      post: {
        summary: "Add a cow to a barn",
        parameters: [{ name: "barnId", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name"],
                properties: { name: { type: "string", minLength: 2 } },
              },
            },
          },
        },
        responses: { "201": { description: "Created" }, "404": { description: "Barn not found" } },
      },
    },
  },
} as const;