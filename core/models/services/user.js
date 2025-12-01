const User = require("../user/user");
const gentoken = require("../../utils/gentoken");

class UserServices {
    async createUser(data) {
        try {
            const user = await User.create(data);
            return user;
        } catch (e) {
            if (e.code === 11000) {
                throw new Error("user already exist");
            }

            throw new Error("unexpected error: " + e.message);
        }
    }

    async findUser(name) {
        try {
            return await User.findOne({ name });
        } catch (e) {
            throw new Error("db error: " + e.message);
        }
    }

    async checkPass(password, name) {
        try {
            const user = await User.findOne({ name });
            if (password === user.password) {
                return true;
            } else {
                return false;
            }
        } catch (e) {
            throw new Error("error in user validation: " + e.message);
        }
    }

    async validateRefreshToken(token, name) {
        try {
            const user = await User.findOne({ name });
            if (token === user.token) {
                return true;
            } else {
                return false;
            }
        } catch (e) {
            throw new Error("error in validating token: " + e.message);
        }
    }

    async createRefreshToken(name) {
        try {
            if (!await User.exists({ name })) {
                throw new Error("user not found");
            }
            const token = gentoken(64);
            const user = await User.findOne({ name });
            if (await User.updateOne(
                { _id: user.id },
                { $set: { token: token } }
            )) {
                return token;
            } else {
                return "0";
            }
        } catch (e) {
            throw new Error("error in generate token: " + e.message);
        }
    }
}

module.exports = new UserServices();