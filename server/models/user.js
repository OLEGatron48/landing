import { Model, DataTypes } from 'sequelize';

export default class User extends Model {
    static initModel(sequelize) {
        User.init(
            {
                id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
                firstName: { type: DataTypes.STRING },
                lastName: { type: DataTypes.STRING },
                email: { type: DataTypes.STRING, unique: true },
                phone: { type: DataTypes.STRING },
                password: { type: DataTypes.STRING },
                admin: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
                token: { type: DataTypes.STRING, allowNull: false },
                createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
                updatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
            },
            { sequelize, modelName: 'User', tableName: 'Users' }
        );
        return User;
    }

    static associate(models) {
        // связи с другими моделями
    }
}
