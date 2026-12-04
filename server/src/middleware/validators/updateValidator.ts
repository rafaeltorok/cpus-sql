import { body, validationResult } from "express-validator";

// TypeScript types
import type { Request, Response, NextFunction } from "express";

// Validations
const validateUpdate = [
  // Manufacturer and Model validation
  body("manufacturer")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Manufacturer name must be at least 3 chars long"),
  body("model")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Model name must be at least 3 chars long"),

  // Cores validation
  body("cores")
    .optional()
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("Number of cores must be an integer number"),
  body("cores")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Number of cores must be at least 1"),

  // Threads validation
  body("threads")
    .optional()
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("Number of threads must be an integer number"),
  body("threads")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Number of threads must be at least 1"),

  // Cache validation
  body("cache")
    .optional()
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("The cache must be a valid amount in MB"),
  body("cache")
    .optional()
    .isFloat({ min: 0.1 })
    .withMessage("The cache amount cannot be less than 0.1MB"),

  // Base clock validation
  body("baseclock")
    .optional()
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("The base clock speed must be a valid number measured in GHz"),
  body("baseclock")
    .optional()
    .isFloat({ min: 0.1 })
    .withMessage("The base clock speed must be at least 0.1GHz"),

  // Boost clock validation
  body("boostclock")
    .optional()
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage(
      "The boost clock speed must be a valid number measured in GHz",
    ),
  body("boostclock")
    .optional()
    .isFloat({ min: 0.1 })
    .withMessage("The boost clock speed must be at least 0.1GHz"),

  // Architecture and Socket validation
  body("architecture")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Architecture name must be at least 3 chars long"),
  body("mbsocket")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Motherboard Socket must be at least 3 chars long"),

  // TDP validation
  body("tdp")
    .optional()
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("TDP must be a valid number measured in watts"),
  body("tdp")
    .optional()
    .isInt({ min: 0 })
    .withMessage("TDP value must be a positive number in watts"),

  // Handles the error response
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMessages: string[] = errors
        .array()
        .map((error) => String(error.msg));
      return res.status(400).json({ error: errorMessages });
    }
    next();
  },
];

export default validateUpdate;
