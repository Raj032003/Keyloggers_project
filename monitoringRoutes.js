const express = require('express');
const router = express.Router();
const { spawn } = require('child_process');
const path = require('path');

// @desc    Save keystroke using Python script
// @route   POST /api/monitoring/save
router.post('/save', (req, res) => {
    const { key } = req.body;

    if (!key) {
        return res.status(400).json({ message: 'No key provided' });
    }

    const scriptPath = path.join(__dirname, '..', 'scripts', 'save_typing.py');

    // Spawn python process to handle the file writing
    const pythonProcess = spawn('python', [scriptPath, key]);

    pythonProcess.on('close', (code) => {
        if (code === 0) {
            res.status(200).json({ success: true });
        } else {
            console.error(`Python script exited with code ${code}`);
            res.status(500).json({ message: 'Failed to save keystroke via Python' });
        }
    });

    pythonProcess.stderr.on('data', (data) => {
        console.error(`Python stderr: ${data}`);
    });
});

// @desc    Download keystrokes log file
// @route   GET /api/monitoring/download
router.get('/download', (req, res) => {
    const logFilePath = path.join(__dirname, '..', 'logs', 'keystrokes.txt');

    res.download(logFilePath, 'keystrokes.txt', (err) => {
        if (err) {
            console.error('Download error:', err);
            res.status(404).json({ message: 'Log file not found' });
        }
    });
});

module.exports = router;
