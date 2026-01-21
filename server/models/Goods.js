module.exports = (sequelize, DataTypes) => {

    const Goods = sequelize.define("Goods", {
        productname: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        heattreatment: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        heattreatment2: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        othersdocs: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        othersdocs2: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        technicalsolution: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        technicalsolution2: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        vsrnm: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        vsrnm2: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        reportingpassport: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        reportingpassport2: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        control: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        datereceiptstate: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        periodprovision: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        productiontime: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        zav: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        ord: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        quantity: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        zametki: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    });

    Goods.associate = (models) => {
        Goods.hasMany(models.materials, {
            onDelete: "cascade",
        })
    }

    return Goods;

};