const UserServices = require("../services/userServices");
const { createUserValidator, loginValidator } = require("../validators/userValidator");

class UserController {

    async createUser(req, res) {
        const { error } = createUserValidator.validate(req.body);
        if (error) return res.status(400).json({ error: error.message });

        try {
            const user = await UserServices.createUser(req.body);
            res.status(201).json(user);
        } catch (e) {
            res.status(400).json({ error: e.message });
        }
    }

    async login(req, res) {
        const { error } = loginValidator.validate(req.body);
        if (error) return res.status(400).json({ error: error.message });

        try {
            const user = await UserServices.findUser(req.body.name);
            if (!user) return res.status(404).json({ error: "user not found" });

            const passOK = await UserServices.checkPass(req.body.password, req.body.name);
            if (!passOK) return res.status(401).json({ error: "invalid password" });

            res.json({ success: true });
        } catch (e) {
            res.status(500).json({ error: e.message });
        }
    }
}

module.exports = new UserController();
