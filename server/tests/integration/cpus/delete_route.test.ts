import { describe, test, before, after, beforeEach } from "node:test";
import assert from "node:assert";
import supertest from "supertest";

// Setup
import { setupDb, dbCleanup } from "../setup.ts";

// Express app
import app from "../../../build/src/app.js";

// Models
import Cpu from "../../../build/src/models/cpu.js";

// Test data
import processors from "../fixtures/processors.ts";

// TypeScript types
import type { CpuType } from "../../../types/types.ts";

// Instantiate the Express Server
const api = supertest(app);

// Helper functions
async function getCount(): Promise<number> {
  const response = await api
    .get("/api/cpus")
    .expect(200)
    .expect("Content-Type", /application\/json/);

  return response.body.count;
}

describe("DELETE /api/cpus", () => {
  before(async () => {
    // Connect to the PostgreSQL database
    await setupDb();
  });

  // Clear all table data after the test suite finishes
  after(async () => {
    await dbCleanup();
  });

  beforeEach(async () => {
    // Clear all previous data
    await Cpu.truncate({ restartIdentity: true });

    // Add sample data for testing
    for (const processor of processors) {
      await api
        .post("/api/cpus")
        .send(processor)
        .expect(201)
        .expect("Content-Type", /application\/json/);
    }
  });

  describe("Valid ID values", () => {
    test("a processor can be removed from the database", async () => {
      // Get a sample processor to be removed
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Get the initial amount of processors
      const initialProcessors = await getCount();

      // Remove the processor
      await api
        .delete(`/api/cpus/${getResponse.body.id}`)
        .expect(204);

      // Get the current amount of processors
      const currentProcessors = await getCount();

      // Confirm the amount of processors has decreased by 1
      assert.strictEqual(currentProcessors, initialProcessors - 1);

      // Confirm the processor has been removed
      getResponse = await api
        .get("/api/cpus/1")
        .expect(404);
    });

    test("a processor cannot be removed twice", async () => {
      // Get a sample processor to be removed
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Get the initial amount of processors
      const initialProcessors = await getCount();

      // Remove the processor
      await api
        .delete(`/api/cpus/${getResponse.body.id}`)
        .expect(204);

      // Get the current amount of processors
      const currentProcessors = await getCount();

      // Confirm the amount of processors has decreased by 1
      assert.strictEqual(currentProcessors, initialProcessors - 1);

      // Confirm it cannot be removed again
      await api
        .delete(`/api/cpus/${getResponse.body.id}`)
        .expect(404);
    });

    test("multiple processors can be removed", async () => {
      // Get a small list of sample processors to be removed
      const processors: CpuType[] = [];
      
      for (let i = 1; i <= 3; i++) {
        const getResponse = await api
          .get(`/api/cpus/${i}`)
          .expect(200)
          .expect("Content-Type", /application\/json/);

        processors.push(getResponse.body);
      }

      // Get the initial amount of processors
      const initialProcessors = await getCount();

      // Remove each one of the processors
      for (const processor of processors) {
        await api
        .delete(`/api/cpus/${processor.id}`)
        .expect(204);
      }
      
      // Get the current amount of processors
      const currentProcessors = await getCount();

      // Confirm the amount of processors has decreased
      assert.strictEqual(currentProcessors, initialProcessors - processors.length);

      // Confirm each one of them have been removed
      for (const processor of processors) {
        await api
          .get(`/api/cpus/${processor.id}`)
          .expect(404);
      }
    });
  });

  describe("Invalid ID values", () => {
    test("a non-existing ID value should return a proper status code", async () => {
      // Get the initial amount of processors
      const initialProcessors = await getCount();

      // Send the DELETE request
      await api
        .delete("/api/cpus/999")
        .expect(404);

      // Get the current amount of processors
      const currentProcessors = await getCount();

      // Confirm the amount of processors has not been changed
      assert.strictEqual(currentProcessors, initialProcessors);
    });

    test("an invalid ID value format should return a proper status code", async () => {
      // Get the initial amount of processors
      const initialProcessors = await getCount();

      // Send the DELETE request
      await api
        .delete("/api/cpus/amd-ryzen-5-5600x")
        .expect(400);

      // Get the current amount of processors
      const currentProcessors = await getCount();

      // Confirm the amount of processors has not been changed
      assert.strictEqual(currentProcessors, initialProcessors);
    });

    test("a missing ID value should return a proper status code", async () => {
      // Get the initial amount of processors
      const initialProcessors = await getCount();

      // Send the DELETE request
      await api
        .delete("/api/cpus")
        .expect(404);

      // Get the current amount of processors
      const currentProcessors = await getCount();

      // Confirm the amount of processors has not been changed
      assert.strictEqual(currentProcessors, initialProcessors);
    });
  });
});
