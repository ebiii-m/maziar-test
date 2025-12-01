const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: { 
            type: String, 
            required: [true, "name is required"], 
            minlength: [3, "name must have at least 3 characters"]
        },

        roles: { 
            type: String,
            enum: {
                values: ["admin", "owner", "user"],
                message: "role is not valid"
            },
            default: "user"
        },

        password: { 
            type: String, 
            required: [true, "password is required"],
            minlength: [4, "password must be at least 4 chars"]
        },

        token: { 
            type: String, 
            required: [true, "token is required"],
        },
    },

    { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
