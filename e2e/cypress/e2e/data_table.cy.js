import { showCpuData, checkRowData } from "./helper";

// Get the sample data before the tests
let processors;

before(() => {
  cy.fixture("processors.json").then((data) => {
    processors = data;
  });
});

after(() => {
  // Remove all sample data after the test suite has finished
  cy.request("POST", `${Cypress.env("backendUrl")}/api/reset`);
});

// Tests
describe("testing the CPU data table", function () {
  beforeEach(function () {
    // Remove all previous data from the database
    cy.request("POST", `${Cypress.env("backendUrl")}/api/reset`);
    
    // Add a sample processor
    const processor = processors.find((p) => p.model === "Ryzen 5 5600X");
    cy.createCpu(processor);

    // Access the main page
    cy.visit("");
  });

  it("all specifications are displayed when clicking the show button", function () {
    const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

    // Click on the show button
    showCpuData(`${processor.manufacturer} ${processor.model}`);

    // Assert all specifications are being correctly displayed
    checkRowData(/cores \/ threads/i, `${processor.cores} / ${processor.threads}`);
    checkRowData(/cache/i, `${processor.cache} MB`);
    checkRowData(/base clock/i, `${processor.baseclock} GHz`);
    checkRowData(/boost clock/i, `${processor.boostclock} GHz`);
    checkRowData(/architecture/i, processor.architecture);
    checkRowData(/socket/i, processor.mbsocket);
    checkRowData(/tdp/i, `${processor.tdp} W`);
  });

  it("a processor can be removed", function () {
    const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

    // Expand the data table
    showCpuData(`${processor.manufacturer} ${processor.model}`);

    // Select the Delete button
    cy.get('#delete-cpu-button').click();

    // Confirm the removal within the dialog message
    cy.get('.dialog-buttons-wrapper > :nth-child(1)').click();

    // Assert a proper notification message is displayed
      cy.get('[open=""] > .dialog-message').contains(
        `${processor.manufacturer} ${processor.model} was removed`
      );
      cy.get('[open=""] > .dialog-button').click();  // Close the notification

    // Confirm the data table has been removed from the list
    cy.get(`${processor.manufacturer} ${processor.model}`).should("not.exist");
  });

  describe("the table Edit mode", function () {
    it("the mode can be activated", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Confirm the Edit mode button controls are visible
      cy.get('#confirm-edit-button').should("be.visible");
      cy.get('#cancel-edit-button').should("be.visible");

      // Confirm all of the input fields are being displayed
      cy.get('#cores-input').should("be.visible");
      cy.get('#threads-input').should("be.visible");
      cy.get('#cache-input').should("be.visible");
      cy.get('#baseclock-input').should("be.visible");
      cy.get('#boostclock-input').should("be.visible");
      cy.get('#architecture-input').should("be.visible");
      cy.get('#mbsocket-input').should("be.visible");
      cy.get('#tdp-input').should("be.visible");
    });

    it("an input field can be typed on", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Confirm the Edit mode button controls are visible
      cy.get('#confirm-edit-button').should("be.visible");
      cy.get('#cancel-edit-button').should("be.visible");

      // Type on a field
      cy.get('#cores-input').clear().type("1");
      
      // Assert the typed value is present
      cy.get('#cores-input').should("have.value", "1");
    });

    it("the specs can be updated", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Type on a field
      cy.get('#cores-input').clear().type("1");

      // Confirm the changes
      cy.get('#confirm-edit-button').click();

      // Assert the edited field has been updated
      checkRowData(/cores \/ threads/i, `1 / ${processor.threads}`);
    });

    it("both the cores and threads can be updated", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Type on a field
      cy.get('#cores-input').clear().type("1");
      cy.get('#threads-input').clear().type("1");

      // Confirm the changes
      cy.get('#confirm-edit-button').click();

      // Assert the edited field has been updated
      checkRowData(/cores \/ threads/i, "1 / 1");
    });

    it("all specs can be updated at once", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");
      const newSpecs = {
        cores: 1,
        threads: 1,
        cache: 1,
        baseclock: 1,
        boostclock: 1,
        architecture: "None",
        mbsocket: "Socket",
        tdp: 1,
      }

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Update all of the specs
      cy.get('#cores-input').clear().type(newSpecs.cores);
      cy.get('#threads-input').clear().type(newSpecs.threads);
      cy.get('#cache-input').clear().type(newSpecs.cache);
      cy.get('#baseclock-input').clear().type(newSpecs.baseclock);
      cy.get('#boostclock-input').clear().type(newSpecs.boostclock);
      cy.get('#architecture-input').clear().type(newSpecs.architecture);
      cy.get('#mbsocket-input').clear().type(newSpecs.mbsocket);
      cy.get('#tdp-input').clear().type(newSpecs.tdp);

      // Confirm the changes
      cy.get('#confirm-edit-button').click();

      // Assert all of the edited fields have been updated
      checkRowData(/cores \/ threads/i, `${newSpecs.cores} / ${newSpecs.threads}`);
      checkRowData(/cache/i, `${newSpecs.cache} MB`);
      checkRowData(/base clock/i, `${newSpecs.baseclock} GHz`);
      checkRowData(/boost clock/i, `${newSpecs.boostclock} GHz`);
      checkRowData(/architecture/i, newSpecs.architecture);
      checkRowData(/socket/i, newSpecs.mbsocket);
      checkRowData(/tdp/i, `${newSpecs.tdp} W`);
    });

    it("an invalid value should be rejected", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Type on a field
      cy.get('#cores-input').clear().type("0");

      // Confirm the changes
      cy.get('#confirm-edit-button').click();

      // Assert a proper error message is displayed
      cy.contains(/failed to update the cpu specs/i);
    });

    it("clicking on the cancel button should not update any specs", function () {
      const processor = processors.find((p) => p.model === "Ryzen 5 5600X");

      // Expand the data table
      showCpuData(`${processor.manufacturer} ${processor.model}`);

      // Activate the Edit mode
      cy.get('#edit-mode-button').click();

      // Type on a field
      cy.get('#cores-input').clear().type("1");

      // Cancel the changes
      cy.get('#cancel-edit-button').click();

      // Assert the edited field has not been update
      checkRowData(/cores \/ threads/i, `${processor.cores} / ${processor.threads}`);
    });
  });
});
