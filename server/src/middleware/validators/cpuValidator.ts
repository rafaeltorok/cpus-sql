import { body, validationResult } from "express-validator";

// TypeScript types
import type { Request, Response, NextFunction } from "express";

// Validations
const validateCpu = [
  // Manufacturer validation
  body("manufacturer").notEmpty().withMessage("Manufacturer name is required"),
  body("manufacturer")
    .isLength({ min: 3, max: 64 })
    .withMessage("Manufacturer name must be at least 3 chars long"),

  // Model name validation
  body("model").notEmpty().withMessage("Model name is required"),
  body("model")
    .isLength({ min: 3, max: 64 })
    .withMessage("Model name must be at least 3 chars long"),

  // Cores validation
  body("cores").notEmpty().withMessage("Number of cores is required"),
  body("cores")
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("Number of cores must be an integer number"),
  body("cores")
    .isInt({ min: 1 })
    .withMessage("Number of cores must be at least 1"),

  // Threads validation
  body("threads").notEmpty().withMessage("Number of threads is required"),
  body("threads")
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("Number of threads must be an integer number"),
  body("threads")
    .isInt({ min: 1 })
    .withMessage("Number of threads must be at least 1"),

  // Cache validation
  body("cache").notEmpty().withMessage("Cache amount is required"),
  body("cache")
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("The cache must be a valid amount in MB"),
  body("cache")
    .isFloat({ min: 0.1 })
    .withMessage("The cache amount cannot be less than 0.1MB"),

  // Base clock validation
  body("baseclock").notEmpty().withMessage("Base Clock speed is required"),
  body("baseclock")
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage("The base clock speed must be a valid number measured in GHz"),
  body("baseclock")
    .isFloat({ min: 0.1 })
    .withMessage("The base clock speed must be at least 0.1GHz"),

  // Boost clock validation
  body("boostclock").notEmpty().withMessage("Boost Clock speed is required"),
  body("boostclock")
    .custom((value) => {
      return typeof value === "number";
    })
    .withMessage(
      "The boost clock speed must be a valid number measured in GHz",
    ),
  body("boostclock")
    .isFloat({ min: 0.1 })
    .withMessage("The boost clock speed must be at least 0.1GHz"),

  // Architecture validation
  body("architecture").notEmpty().withMessage("Architecture name is required"),
  body("architecture")
    .isLength({ min: 3, max: 64 })
    .withMessage("Architecture name must be at least 3 chars long"),

  // Motherboard Socket validation
  body("mbsocket").notEmpty().withMessage("Motherboard socket is required"),
  body("mbsocket")
    .isLength({ min: 3, max: 64 })
    .withMessage("Motherboard socket must be at least 3 chars long"),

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

export default validateCpu;
