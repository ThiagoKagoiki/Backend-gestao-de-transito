import { DataTypes } from 'sequelize';

export default (sequelize) => {
  const Vaga = sequelize.define('Vaga', {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true, 
      autoIncrement: true 
    },
    numero: { 
      type: DataTypes.INTEGER, 
      allowNull: false, 
      unique: true,        // cada vaga tem um número único
      validate: {
        min: 1,
        max: 10            // só existem 10 vagas numeradas
      }
    },
    status: { 
      type: DataTypes.ENUM('ocupado', 'livre'), 
      allowNull: false, 
      defaultValue: 'livre'
    },
    placaCarro: { 
      type: DataTypes.STRING, 
      allowNull: true, 
      unique: true,        // um carro não pode estar em duas vagas
      references: {
        model: 'Motorista',
        key: 'placa'
      }
    }
  });

  return Vaga;
};
