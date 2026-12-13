let processors;

before(() => {
  // Remove all previous data from the database
  cy.request("POST", `${Cypress.env("backendUrl")}/api/reset`);

  // Add all available sample data
  cy.fixture("processors.json")
    .then((data) => {
      processors = data;
    })
    .then((data) => {
      for (const processor of data) {
        cy.createCpu(processor);
      }
    });
});

after(() => {
  // Remove all sample data after the test suite has finished
  cy.request("POST", `${Cypress.env("backendUrl")}/api/reset`);
});

// Tests
describe("the page navigation functionality", function () {
  beforeEach(function () {
    // Access the main page
    cy.visit("");

    // Wait for the page to finish loading the data
    cy.get("[open=''] > .dialog-message").should("not.exist");
  });

  it("the page navigation controls are visible", function () {
    cy.get("footer.footer").scrollIntoView();

    // Assert the button controls are present
    cy.get("button[aria-label='Go to first page']").should("be.visible"); // Return to first page
    cy.get("button[aria-label='Go to previous page']").should("be.visible"); // Previous page
    cy.get("button[aria-label='Go to next page']").should("be.visible"); // Next page
    cy.get("button[aria-label='Go to last page']").should("be.visible"); // Go to last
  });

  it("the page selection works", function () {
    // Click on the 2nd page selector
    cy.get("button[aria-label='Go to page 2']").click();

    // Wait for the page to finish loading the data
    cy.get("[open=''] > .dialog-message").should("not.exist");

    // Assert the correct page number is present within the URL params
    cy.location("search").should((search) => {
      const params = new URLSearchParams(search);
      expect(params.get("page")).to.equal("2");
    });

    // Assert the 9th processor is present within the second page
    const processor = processors[8];
    cy.contains(`${processor.manufacturer} ${processor.model}`).should("be.visible");
  });

  it("the previous and next buttons works", function () {
    // Go to the second page
    cy.get("button[aria-label='Go to next page']").click();

    // Wait for the page to finish loading the data
    cy.get("[open=''] > .dialog-message").should("not.exist");

    // Assert the correct page number is present within the URL params
    cy.location("search").should((search) => {
      const params = new URLSearchParams(search);
      expect(params.get("page")).to.equal("2");
    });

    // Assert the 9th processor is present within the second page
    const secondPageProcessor = processors[8];
    cy.contains(`${secondPageProcessor.manufacturer} ${secondPageProcessor.model}`).should("be.visible");

    // Return to the first page
    cy.get("button[aria-label='Go to previous page']").click();

    // Wait for the page to finish loading the data
    cy.get("[open=''] > .dialog-message").should("not.exist");

    // Assert the correct page number is present within the URL params
    cy.location("search").should((search) => {
      const params = new URLSearchParams(search);
      expect(params.get("page")).to.equal("1");
    });

    // Assert the 1st processor is present within the first page
    const firstPageProcessor = processors[0];
    cy.contains(`${firstPageProcessor.manufacturer} ${firstPageProcessor.model}`).should("be.visible");
  });

  it("the first and last page buttons works", function () {
    // Confirm a processor from the first page is being displayed
    cy.contains(`${processors[0].manufacturer} ${processors[0].model}`);

    // Go to the last page
    cy.get("button[aria-label='Go to last page']").click();

    // Wait for the page to finish loading the data
    cy.get("[open=''] > .dialog-message").should("not.exist");

    // Assert the last processor is present within the second page
    const lastPageProcessor = processors[processors.length - 1];
    cy.contains(`${lastPageProcessor.manufacturer} ${lastPageProcessor.model}`);

    // Click on the return to the first page button
    cy.get("button[aria-label='Go to first page']").click();

    // Wait for the page to finish loading the data
    cy.get("[open=''] > .dialog-message").should("not.exist");

    // Assert the 1st processor is present within the first page
    const firstPageProcessor = processors[0];
    cy.contains(`${firstPageProcessor.manufacturer} ${firstPageProcessor.model}`);
  });
});
