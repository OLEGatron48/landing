import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models/index.js';
import dotenv from 'dotenv';
import {Op, where} from "sequelize";
dotenv.config();

console.log('JWT_ACCESS_SECRET:', process.env.JWT_ACCESS_SECRET);
console.log('JWT_REFRESH_SECRET:', process.env.JWT_REFRESH_SECRET);
const { User } = db;

class AuthController {
    // 📝 Регистрация
    async register(req, res) {
        try {
            const { firstName, lastName, email, phone, password } = req.body;

            const existingUser = await User.findOne({ where: { email } });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Пользователь с таким email уже существует',
                });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            // Генерация refresh token
            const refreshToken = jwt.sign(
                { email },
                process.env.JWT_REFRESH_SECRET,
                { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
            );

            const user = await User.create({
                firstName,
                lastName,
                email,
                phone: phone || null,
                password: hashedPassword,
                token: refreshToken,
            });

            // Генерация access token
            const accessToken = jwt.sign(
                { userId: user.id, email: user.email },
                process.env.JWT_ACCESS_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
            );

            res.cookie("refreshToken", refreshToken, {
                maxAge: 60 * 60 * 1000 * 24 * 7, // Cookie expires after 1 hour
                httpOnly: true,
            });

            res.status(201).json({
                success: true,
                message: 'Пользователь зарегистрирован',
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    phone: user.phone,
                },
                accessToken,
                refreshToken,
            });
        } catch (error) {
            console.error('Ошибка регистрации:', error);
            res.status(500).json({ success: false, message: 'Ошибка сервера' });
        }
    }

    // 📝 Вход
    async login(req, res) {
        try {
            const { email, password } = req.body;


            const user = await User.findOne({ where: { email } });
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'Неверный email или пароль',
                });
            }

            console.log(user)

            const isPasswordValid = await bcrypt.compare(password, user.password);
            console.log(isPasswordValid)
            if (!isPasswordValid) {
                return res.status(401).json({
                    success: false,
                    message: 'Неверный email или пароль',
                });
            }

            const accessToken = jwt.sign(
                { userId: user.id, email: user.email },
                process.env.JWT_ACCESS_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
            );

            const refreshToken = jwt.sign(
                { email: user.email },
                process.env.JWT_REFRESH_SECRET,
                { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
            );

            await user.update({ token: refreshToken });

            res.cookie("refreshToken", refreshToken, {
                maxAge: 60 * 60 * 1000 * 24 * 7, // Cookie expires after 1 hour
                httpOnly: true
            });

            res.json({
                success: true,
                message: 'Вход выполнен успешно',
                user: {
                    id: user.id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    phone: user.phone,
                    admin: user.admin
                },
                accessToken,
                refreshToken,
            });
        } catch (error) {
            console.error('Ошибка входа:', error);
            res.status(500).json({ success: false, message: 'Ошибка сервера' });
        }
    }

    // 📝 Обновление access token
    async refreshToken(req, res) {
        try {

            const { refreshToken } = req.body;

            if (!refreshToken) {
                return res.status(401).json({ success: false, message: 'Refresh token обязателен' });
            }

            const user = await User.findOne({ where: { token: refreshToken } });
            if (!user) {
                return res.status(403).json({ success: false, message: 'Недействительный refresh token' });
            }

            // Проверка валидности refresh токена
            jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err) => {
                if (err) {
                    return res.status(403).json({ success: false, message: 'Недействительный refresh token' });
                }

                const newAccessToken = jwt.sign(
                    { userId: user.id, email: user.email },
                    process.env.JWT_ACCESS_SECRET,
                    { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
                );

                res.json({ success: true, accessToken: newAccessToken });
            });
        } catch (error) {
            console.error('Ошибка обновления токена:', error);
            res.status(500).json({ success: false, message: 'Ошибка сервера' });
        }
    }

    // 📝 Выход (удаление refresh token)
    async logout(req, res) {
        try {
            const { refreshToken } = req.body;
            if (refreshToken) {
                await User.update({ token: null }, { where: { token: refreshToken } });
            }

            res.json({ success: true, message: 'Выход выполнен успешно' });
        } catch (error) {
            console.error('Ошибка выхода:', error);
            res.status(500).json({ success: false, message: 'Ошибка сервера' });
        }
    }

    async getUserById(req, res) {
        const userId = req.params.id;

        const currentUser = await User.findByPk(userId);
        if (!currentUser) {
            res.status(404).json({ success: false, message: 'Такой пользователь не найден' })
        }

        res.status(200).json({ success:true, user: currentUser })

    }

    async getAllUsers(req, res) {
        const userId = req.params.id.toString();

        const allUsers = await User.findAll({where:
                {
                    id: { [Op.ne]: userId }
                }
        });

        res.status(200).json({ success:true, users: allUsers })
    }

    async deleteUser(req, res) {
        const userId = req.params.id;

        try {
            await User.destroy({
                where: {
                    id: userId
                }
            })
        } catch (error) {
            res.status(404).json({ success: false, message: 'Такого пользователя не найдено' })
        }


        res.status(200).json({ success: true, message: 'Успешно удалён' })
    }

    // 📝 Профиль пользователя
    async getProfile(req, res) {
        try {
            const user = await User.findByPk(req.user?.userId, {
                attributes: { exclude: ['password', 'token'] },
            });

            if (!user) {
                return res.status(404).json({ success: false, message: 'Пользователь не найден' });
            }

            res.json({ success: true, user });
        } catch (error) {
            console.error('Ошибка получения профиля:', error);
            res.status(500).json({ success: false, message: 'Ошибка сервера' });
        }
    }

}

export default new AuthController();
