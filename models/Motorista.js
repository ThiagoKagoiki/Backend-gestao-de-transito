import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Motorista = sequelize.define('Motorista', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    senha: { type: DataTypes.STRING, allowNull: false },
    placa: { type: DataTypes.STRING, allowNull: false, unique: true }
  });

  return Motorista;
};