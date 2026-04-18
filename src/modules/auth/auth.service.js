const prisma = require('../../config/db');
const bcrypt = require('bcrypt');
const ApiError = require('../../utils/ApiError');
const PaginationUtil =
    require('../../utils/pagination');

class AuthService {

    async register(data) {

        const { name, email, password, role } = data;

        const finalRole = role || 'CUSTOMER';

        const existingUser =
            await prisma.user.findUnique({
                where: { email }
            });

        if (existingUser) {
            throw new ApiError(
                'Email already exists',
                400
            );
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user =
            await prisma.user.create({
                data: {
                    name,
                    email,
                    password: hashedPassword,
                    role: finalRole
                }
            });

        const { password: _, ...safeUser } = user;
        return safeUser;
    }

    async login(data) {

        const { email, password } = data;

        const user =
            await prisma.user.findUnique({
                where: { email }
            });

        if (!user) {
            throw new ApiError(
                'User not found',
                404
            );
        }

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isMatch) {
            throw new ApiError(
                'Invalid password',
                401
            );
        }

        if (user.status !== 'ACTIVE') {
            throw new ApiError('User is inactive', 403);
        }

        const { password: _, ...safeUser } = user;
        return safeUser;
    }

}

module.exports = new AuthService();