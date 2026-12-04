import { describe, test, before, beforeEach, after } from "node:test";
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

// Instantiate the Express server
const api = supertest(app);

// Tests
describe("PATCH /api/cpus", () => {
  before(async () => {
    // Connect to the PostgreSQL database
    await setupDb();
  });

  beforeEach(async () => {
    // Clear all previous data
    await Cpu.truncate({ restartIdentity: true });

    // Add some sample data for testing
    await api
      .post("/api/cpus")
      .send(processors[0])
      .expect(201)
      .expect("Content-Type", /application\/json/);

    await api
      .post("/api/cpus")
      .send(processors[1])
      .expect(201)
      .expect("Content-Type", /application\/json/);
  });

  // Clear all table data after the test suite finishes
  after(async () => {
    await dbCleanup();
  });

  describe("valid update data", () => {
    test("the processor specifications can be updated", async () => {
      // Get a sample processor to be updated
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        cores: originalCpu.cores * 2,
        threads: originalCpu.cores * 2,
      };

      // Update the processor
      await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Fetch the processor with the updated data
      getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const updatedCpu = getResponse.body;

      // Confirm the data has been updated
      assert.strictEqual(updatedCpu.cores, dataToUpdate.cores);
      assert.strictEqual(updatedCpu.threads, dataToUpdate.threads);
    });

    test("updating a specification should not modify any other fields", async () => {
      // Get a sample processor to be updated
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        cores: originalCpu.cores * 2,
      };

      // Update the processor
      await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Fetch the processor with the updated data
      getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const updatedCpu = getResponse.body;

      // Confirm no other field has been updated
      // Insert only the modified field to prevent assertion errors
      assert.deepStrictEqual({ ...originalCpu, cores: dataToUpdate.cores }, updatedCpu);
    });

    test("should return the updated processor within the response", async () => {
      // Get a sample processor to be updated
      const getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        cores: originalCpu.cores * 2,
        threads: originalCpu.cores * 2,
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Get the updated data
      const updatedCpu = patchResponse.body;

      // Confirm the returned data contains the updated fields
      assert.deepStrictEqual({ ...originalCpu, ...dataToUpdate }, updatedCpu);
    });

    test("the clock speeds should accept float numbers", async () => {
      // Get a sample processor to be updated
      const getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        baseclock: 1.1,
        boostclock: 1.1,
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Get the updated data
      const updatedCpu = patchResponse.body;

      // Confirm the returned data contains the updated fields
      assert.deepStrictEqual({ ...originalCpu, ...dataToUpdate }, updatedCpu);
    });

    test("the cache amount should accept float numbers", async () => {
      // Get a sample processor to be updated
      const getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        cache: 1.1,
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Get the updated data
      const updatedCpu = patchResponse.body;

      // Confirm the returned data contains the updated fields
      assert.deepStrictEqual({ ...originalCpu, ...dataToUpdate }, updatedCpu);
    });

    test("the minimum boundary values should be accepted", async () => {
      // Get a sample processor to be updated
      const getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        manufacturer: "AMD",
        model: "CPU",
        cores: 1,
        threads: 1,
        cache: 0.1,
        baseclock: 0.1,
        boostclock: 0.1,
        architecture: "ABC",
        mbsocket: "123",
        tdp: 0,
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      // Get the updated data
      const updatedCpu = patchResponse.body;

      // Confirm the returned data contains the updated fields
      assert.deepStrictEqual({ ...dataToUpdate, id: originalCpu.id }, updatedCpu);
    });
  });

  describe("invalid update data", () => {
    test("values below the minimum boundaries should not be accepted", async () => {
      // Get a sample processor to be updated
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        manufacturer: "",
        model: "",
        cores: 0,
        threads: 0,
        cache: 0,
        baseclock: 0,
        boostclock: 0,
        architecture: "",
        mbsocket: "",
        tdp: -1,
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(400)
        .expect("Content-Type", /application\/json/);

      // Fetch the current processor data
      getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const currentCpu = getResponse.body;

      // Assert there are error messages within the response
      assert.ok(patchResponse.body.error.includes("Manufacturer name must be at least 3 chars long"));
      assert.ok(patchResponse.body.error.includes("Model name must be at least 3 chars long"));
      assert.ok(patchResponse.body.error.includes("Number of cores must be at least 1"));
      assert.ok(patchResponse.body.error.includes("Number of threads must be at least 1"));
      assert.ok(patchResponse.body.error.includes("The cache amount cannot be less than 0.1MB"));
      assert.ok(patchResponse.body.error.includes("The base clock speed must be at least 0.1GHz"));
      assert.ok(patchResponse.body.error.includes("The boost clock speed must be at least 0.1GHz"));
      assert.ok(patchResponse.body.error.includes("Architecture name must be at least 3 chars long"));
      assert.ok(patchResponse.body.error.includes("Motherboard Socket must be at least 3 chars long"));
      assert.ok(patchResponse.body.error.includes("TDP value must be a positive number in watts"));

      // Confirm the original data has not been updated
      assert.deepStrictEqual(originalCpu, currentCpu);
    });

    test("float values for integer only fields should not be accepted", async () => {
      // Get a sample processor to be updated
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        cores: 1.1,
        threads: 1.1,
        tdp: 1.1,
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(400)
        .expect("Content-Type", /application\/json/);

      // Fetch the current processor data
      getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const currentCpu = getResponse.body;

      // Assert there are error messages within the response
      assert.ok(patchResponse.body.error.includes("Number of cores must be at least 1"));
      assert.ok(patchResponse.body.error.includes("Number of threads must be at least 1"));
      assert.ok(patchResponse.body.error.includes("TDP value must be a positive number in watts"));

      // Confirm the original data has not been updated
      assert.deepStrictEqual(originalCpu, currentCpu);
    });

    test("non-numeric values for numeric fields should not be accepted", async () => {
      // Get a sample processor to be updated
      let getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const originalCpu = getResponse.body;

      // Add the data to be updated
      const dataToUpdate = {
        cores: "1",
        threads: true,
        cache: NaN,
        baseclock: -Infinity,
        boostclock: Infinity,
        tdp: "none",
      };

      // Update the processor
      const patchResponse = await api
        .patch(`/api/cpus/${originalCpu.id}`)
        .send(dataToUpdate)
        .expect(400)
        .expect("Content-Type", /application\/json/);

      // Fetch the current processor data
      getResponse = await api
        .get("/api/cpus/1")
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const currentCpu = getResponse.body;

      // Assert there are error messages within the response
      assert.ok(patchResponse.body.error.includes("Number of cores must be an integer number"));
      assert.ok(patchResponse.body.error.includes("Number of threads must be an integer number"));
      assert.ok(patchResponse.body.error.includes("The cache must be a valid amount in MB"));
      assert.ok(patchResponse.body.error.includes("The base clock speed must be a valid number measured in GHz"));
      assert.ok(patchResponse.body.error.includes("The boost clock speed must be a valid number measured in GHz"));
      assert.ok(patchResponse.body.error.includes("TDP must be a valid number measured in watts"));

      // Confirm the original data has not been updated
      assert.deepStrictEqual(originalCpu, currentCpu);
    });
  });
});
