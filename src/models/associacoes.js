
import chefModel from "./chefModels.js";
import receitaModel from "./receitaModel.js";
import usuarioModel from "./usuarioModel.js";

//Relacionamento M:N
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

export { chefModel, receitaModel, usuarioModel };