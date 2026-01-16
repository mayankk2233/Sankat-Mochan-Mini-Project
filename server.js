const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');


app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function readData() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
            return [];
        }
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading data:', error);
        return [];
    }
}


function writeData(data) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error('Error writing data:', error);
        return false;
    }
}


app.post('/api/addUser', (req, res) => {
    try {
        const userData = req.body;

        if (!userData.cadetName || !userData.enrollmentNumber) {
            return res.status(400).json({
                success: false,
                message: 'Cadet name and enrollment number are required'
            });
        }


        const users = readData();

        // Add unique ID and timestamp
        const newUser = {
            id: Date.now().toString(), // Simple unique ID
            ...userData,
            timestamp: new Date().toISOString()
        };

        // Add to array
        users.push(newUser);

        // Save to file
        if (writeData(users)) {
            res.json({
                success: true,
                message: 'Cadet record saved successfully!',
                data: newUser
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to save data'
            });
        }
    } catch (error) {
        console.error('Error in addUser:', error);
        res.status(500).json({
            success: false,
            message: 'Server error: ' + error.message
        });
    }
});

// 2️⃣ GET /api/getUsers - Fetch all cadet records
app.get('/api/getUsers', (req, res) => {
    try {
        const users = readData();
        res.json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error('Error in getUsers:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users'
        });
    }
});

// 3️⃣ DELETE /api/deleteUser/:id - Delete a specific cadet record
app.delete('/api/deleteUser/:id', (req, res) => {
    try {
        const { id } = req.params;
        const users = readData();

        // Find user index
        const userIndex = users.findIndex(user => user.id === id);

        if (userIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Remove user
        const deletedUser = users.splice(userIndex, 1)[0];

        // Save updated data
        if (writeData(users)) {
            res.json({
                success: true,
                message: 'User deleted successfully',
                data: deletedUser
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to delete user'
            });
        }
    } catch (error) {
        console.error('Error in deleteUser:', error);
        res.status(500).json({
            success: false,
            message: 'Server error: ' + error.message
        });
    }
});

// 4️⃣ PUT /api/updateUser/:id - Update a specific cadet record
app.put('/api/updateUser/:id', (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const users = readData();

        // Find user index
        const userIndex = users.findIndex(user => user.id === id);

        if (userIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Update user data (keep original id and timestamp)
        users[userIndex] = {
            ...users[userIndex],
            ...updatedData,
            id: users[userIndex].id, // Keep original ID
            updatedAt: new Date().toISOString() // Add update timestamp
        };

        // Save updated data
        if (writeData(users)) {
            res.json({
                success: true,
                message: 'User updated successfully',
                data: users[userIndex]
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Failed to update user'
            });
        }
    } catch (error) {
        console.error('Error in updateUser:', error);
        res.status(500).json({
            success: false,
            message: 'Server error: ' + error.message
        });
    }
});

// ========================================
// ROOT ENDPOINT
// ========================================
app.get('/api', (req, res) => {
    res.json({
        message: 'Sankat Mochan API is running!',
        endpoints: {
            addUser: 'POST /api/addUser',
            getUsers: 'GET /api/getUsers',
            updateUser: 'PUT /api/updateUser/:id',
            deleteUser: 'DELETE /api/deleteUser/:id'
        }
    });
});

// ========================================
// START SERVER
// ========================================
app.listen(PORT, () => {
    console.log('========================================');
    console.log('🚀 SANKAT MOCHAN SERVER RUNNING');
    console.log('========================================');
    console.log(`📡 Server: http://localhost:${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api`);
    console.log('========================================');
    console.log('Available Endpoints:');
    console.log('  POST   /api/addUser');
    console.log('  GET    /api/getUsers');
    console.log('  PUT    /api/updateUser/:id');
    console.log('  DELETE /api/deleteUser/:id');
    console.log('========================================');
});
