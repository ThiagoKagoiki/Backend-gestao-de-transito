import { Sequelize } from 'sequelize';
import {config} from 'dotenv';
import MotoristaModel from './Motorista.js';
import VagaModel from './Vaga.js';

config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres'
  }
);

const db = {
  Sequelize,
  sequelize,
  User: MotoristaModel(sequelize),
  Consulta: VagaModel(sequelize)
};

export default db;