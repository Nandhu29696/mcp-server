const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Doctor = sequelize.define("Doctor", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    specialization: DataTypes.STRING,
    available: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  });

  return Doctor;
};