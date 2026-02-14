import Admin from "../models/admin.js";

// create admin  with email and userName and password 
// if admin already exists return error
// if admin created return success

export const registerAdmin = async (req, res) => {
    try {
        const { email, name, password, confirmPassword } = req.body;

        if (!email || !name || !password || !confirmPassword) {
            throw new Error("All fields are required");
        }

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            throw new Error("Admin already exists");
        }

        if (password !== confirmPassword) {
            throw new Error("Passwords do not match");
        }

        const admin = await Admin.create(req.body);
        res.status(201).json({ admin });


    } catch (error) {
        res.status(400).json({ error: error.message });
    }


}

// login admin with email and password
// if admin not found return error
// if admin found return success

export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new Error("All fields are required");
        }

        const admin = await Admin.findOne({ email });
        if (!admin) {
            throw new Error("Admin not found");
        }

        if (admin.password !== password) {
            throw new Error("Incorrect password");
        }

        res.status(200).json({ admin });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}