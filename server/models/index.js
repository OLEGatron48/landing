import fs from 'fs';
import path from 'path';
import { Sequelize } from 'sequelize';
import process from 'process';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = JSON.parse(fs.readFileSync(path.join(__dirname, '../config/config.json'), 'utf-8'))[process.env.NODE_ENV || 'development'];

const sequelize = new Sequelize(config.database, config.username, config.password, config);

const db = { sequelize, Sequelize };

// Загружаем модели
const files = fs.readdirSync(__dirname).filter(f => f !== path.basename(__filename) && f.endsWith('.js'));

for (const file of files) {
    const module = await import(pathToFileURL(path.join(__dirname, file)).href);
    if (module.default?.initModel) {
        const model = module.default.initModel(sequelize);
        db[model.name] = model;
    }
}

// Связи моделей
for (const modelName of Object.keys(db)) {
    if (db[modelName]?.associate) db[modelName].associate(db);
}

export default db;
