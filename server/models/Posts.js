module.exports = (sequelize, DataTypes) => {
    const Posts = sequelize.define('Posts', {
        Titulo: {
            type: DataTypes.STRING,
            allowNull: false
        },
        NomeUsuario: {
            type: DataTypes.STRING,
            allowNull: false
        },
        Descricao: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

    return Posts
}