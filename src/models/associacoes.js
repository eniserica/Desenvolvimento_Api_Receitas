
import chefModel from "./chefModels.js";
import receitaModel from "./receitaModel.js";
import usuarioModel from "./usuarioModel.js";
import favoritaModel from "./favoritaModel.js";
import curtidaModel from "./curtidaModel.js";
import comentarioModel from "./comentarioModel.js";

//Relacionamento M:N -> receita e chef
chefModel.belongsToMany(receitaModel,{
    through:'chefs_receitas',
    foreignKey: 'chef_id',
    otherKey: 'receita_id'
});
receitaModel.belongsToMany(chefModel,{
    through:'chefs_receitas',
    foreignKey: 'receita_id',
    otherKey: 'chef_id'
});

//Relacionamento M:N -> receita e usuario (favoritas)
usuarioModel.belongsToMany(receitaModel, { 
    through: favoritaModel, 
    foreignKey: 'usuario_id',
    otherKey: 'receita_id'
});
receitaModel.belongsToMany(usuarioModel, { 
    through: favoritaModel, 
    foreignKey: 'receita_id',
    otherKey: 'usuario_id'
});

//Relacionamento curtida
usuarioModel.hasMany(curtidaModel, { foreignKey: "usuario_id",  });
curtidaModel.belongsTo(usuarioModel, { foreignKey: "usuario_id" });

receitaModel.hasMany(curtidaModel, { foreignKey: "receita_id" });
curtidaModel.belongsTo(receitaModel, { foreignKey: "receita_id" });

//Relacionamento comentario
usuarioModel.hasMany(comentarioModel, { foreignKey: "usuario_id" });
comentarioModel.belongsTo(usuarioModel, { foreignKey: "usuario_id" });

receitaModel.hasMany(comentarioModel, { foreignKey: "receita_id" });
comentarioModel.belongsTo(receitaModel, { foreignKey: "receita_id" });

export { chefModel, receitaModel, usuarioModel, favoritaModel, curtidaModel, comentarioModel };