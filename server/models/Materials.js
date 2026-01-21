module.exports = (sequelize, DataTypes) => {

    const materials = sequelize.define("materials", {
        materialname: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        code: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        mass: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        normgood: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        normorder: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        note: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        pki: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        account: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        datepay: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        supplier: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        datearrival: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        datevk: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        dateotk: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        sertificate: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        dateclosesert: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        dop1: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        dop2: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        dop3: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        dop4: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        numsert: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        status: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style1: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style2: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style3: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style4: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style5: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style6: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style7: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style8: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style9: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        style10: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        GoodId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    return materials;

};