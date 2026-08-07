import Sequelize from 'sequelize';
import databaseConfig from '../config/database';
import Pessoa from '../models/Pessoa';

const models = [Pessoa];

class Database {
  constructor() {
    this.init();
  }

  init() {
    this.connection = new Sequelize(databaseConfig);

    models.forEach((model) => {
      model.init(this.connection);
    });

    models.forEach((model) => {
      if (model.associate) {
        model.associate(this.connection.models);
      }
    });
  }
}

export default new Database();
