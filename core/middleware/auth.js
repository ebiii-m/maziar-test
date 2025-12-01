const UserServices = require("../services/userServices");

module.exports = async function auth(req, res, next) {
    try {
        const token = req.cookies?.token;
        const name = req.cookies?.name;

        if (!token || !name) {
            return res.status(401).json({ error: "no auth cookies found" });
        }

        // find user via service
        const user = await UserServices.findUser(name);
        if (!user) {
            return res.status(404).json({ error: "user not found" });
        }

        // validate token via service
        const isValid = await UserServices.validateRefreshToken(token, name);
        if (!isValid) {
            return res.status(401).json({ error: "invalid token" });
        }

        // rotate token using service
        const newToken = await UserServices.createRefreshToken(name);

        // reset cookies
        res.cookie("token", newToken, {
            httpOnly: true,
            secure: false,   
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        // you may refresh name too (optional)
        res.cookie("name", name, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24 * 7
        });

        req.user = user;
        next();

    } catch (e) {
        return res.status(500).json({ error: "auth error: " + e.message });
    }
};
