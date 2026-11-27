const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../db/data.json');

if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
}

exports.getAllUsers = (req, res) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status:500,
                message:"internal server error!"
            });
        }
        try {
            res.json(JSON.parse(data));
        } catch (parseErr) {
            res.json([]);
        }
    });
};

exports.createUser = (req, res) => {
    const newData = req.body;

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading to file!" });
        }
        let list = [];
        try {
            if (data && data.trim() !== "") {
                list = JSON.parse(data);
            }
        } catch (parseErr) {
            list = [];
        }
        
        const itemWithId = { id: Date.now(), ...newData };
        list.push(itemWithId);

        fs.writeFile(filePath, JSON.stringify(list, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Error writing to file!" });
            }
            res.status(201).json({ 
                message: "succesfully added!", 
                data: itemWithId 
            });
        });
    });
};
exports.deleteUser = (req, res) => {
    const { id } = req.params;

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Error reading to file!" });
        }
        let list = [];
        try {
            list = data && data.trim() !== "" ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ success: false, message: "Internal server error!" });
        }

        const userExists = list.some(user => user.id == id);
        if (!userExists) {
            return res.status(404).json({ 
                success: false, 
                message: `ID: ${id} not found!` 
            });
        }

        const updatedList = list.filter(user => user.id != id);
        fs.writeFile(filePath, JSON.stringify(updatedList, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ success: false, message: "Error updating to file!" });
            }
            res.status(200).json({ 
                success: true, 
                message: `ID: ${id} user deleted!` 
            });
        });
    });
};

exports.getUserById = (req, res) => {
    const { id } = req.params;

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Error reading to file!" });
        }

        let list = [];
        try {
            list = data && data.trim() !== "" ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ success: false, message: "Internal server error!" });
        }

        const user = list.find(u => u.id == id);
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: `ID: ${id} not found1` 
            });
        }
        res.status(200).json({ success: true, message:"OK", data: user });
    });
};

exports.updateUser = (req, res) => {
    const { id } = req.params;
    const updatedFields = req.body;

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Faylni o'qishda xatolik" });
        }
        let list = [];
        try {
            list = data && data.trim() !== "" ? JSON.parse(data) : [];
        } catch (parseErr) {
            return res.status(500).json({ success: false, message: "JSON fayl formatida xatolik" });
        }

        const userIndex = list.findIndex(u => u.id == id);
        if (userIndex === -1) {
            return res.status(404).json({ 
                success: false, 
                message: `ID: ${id} user not found!` 
            });
        }
        list[userIndex] = { ...list[userIndex], ...updatedFields, id: list[userIndex].id };
        fs.writeFile(filePath, JSON.stringify(list, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ success: false, message: "Faylga yozishda xatolik" });
            }
            res.status(200).json({ 
                success: true, 
                message: "User data succesfully updated!", 
                data: list[userIndex] 
            });
        });
    });
};