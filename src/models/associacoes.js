
import chefModel from "./chefModels.js";
import receitaModel from "./receitaModel.js";
import usuarioModel from "./usuarioModel.js";
import favoritaModel from "./favoritaModel.js";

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

export { chefModel, receitaModel, usuarioModel, favoritaModel };