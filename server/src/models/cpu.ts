import { Model, DataTypes } from "sequelize";
import sequelize from "../utils/db.js";

// CPU model
export default class Cpu extends Model {}
Cpu.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    manufacturer: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Manufacturer name is required",
        },
        len: {
          args: [3, 64],
          msg: "Manufacturer name must be at least 3 chars long",
        },
      },
    },
    model: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Model name is required",
        },
        len: {
          args: [3, 64],
          msg: "Model name must be at least 3 chars long",
        },
      },
    },
    cores: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: "Number of cores must be an integer number",
        },
        min: {
          args: [1],
          msg: "Number of cores must be at least 1",
        },
        notNull: {
          msg: "Number of cores is required",
        },
      },
    },
    threads: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: "Number of threads must be an integer number",
        },
        min: {
          args: [1],
          msg: "Number of threads must be at least 1",
        },
        notNull: {
          msg: "Number of threads is required",
        },
      },
    },
    cache: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        isFloat: {
          msg: "The cache must be a valid amount in MB",
        },
        min: {
          args: [0.1],
          msg: "The cache amount cannot be less than 0.1MB",
        },
        notNull: {
          msg: "Cache amount is required",
        },
      },
    },
    baseclock: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        isFloat: {
          msg: "The base clock speed must be a valid number measured in GHz",
        },
        min: {
          args: [0.1],
          msg: "The base clock speed must be at least 0.1GHz",
        },
        notNull: {
          msg: "Base Clock speed is required",
        },
      },
    },
    boostclock: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        isFloat: {
          msg: "The boost clock speed must be a valid number measured in GHz",
        },
        min: {
          args: [0.1],
          msg: "The boost clock speed must be at least 0.1GHz",
        },
        notNull: {
          msg: "Boost Clock speed is required",
        },
      },
    },
    architecture: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Architecture name is required",
        },
        len: {
          args: [3, 64],
          msg: "Architecture name must be at least 3 chars long",
        },
      },
    },
    mbsocket: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Motherboard socket is required",
        },
        len: {
          args: [3, 64],
          msg: "Motherboard socket must be at least 3 chars long",
        },
      },
    },
    tdp: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        isInt: {
          msg: "TDP must be a valid number measured in watts",
        },
        min: {
          args: [0],
          msg: "TDP value must be a positive number in watts",
        },
      },
    },
  },
  {
    sequelize,
    underscored: true,
    timestamps: false,
    modelName: "cpu",
  },
);
