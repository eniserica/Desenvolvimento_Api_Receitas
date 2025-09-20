import { Sequelize } from "sequelize";

// export const conn = new Sequelize('apiReceitas3D', 'root', '123456789',{
//     host: 'localhost',
//     dialect: "mysql",
//     port: 3306
// })

export const conn = new Sequelize({
  dialect: 'sqlite',
  storage: './dev.sqlite'
});