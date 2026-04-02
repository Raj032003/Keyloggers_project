const generateCaptcha = require('../utils/captchaGenerator');

// @desc    Generate a CAPTCHA
// @route   GET /api/captcha
// @access  Public
const getCaptcha = (req, res) => {
    try {
        const captcha = generateCaptcha();

        // Save captcha text to session
        req.session.captchaText = captcha.text;

        // Return SVG content directly with proper headers
        res.type('svg');
        res.status(200).send(captcha.data);
    } catch (error) {
        console.error('Captcha error:', error);
        res.status(500).json({ message: 'Error generating CAPTCHA' });
    }
};

module.exports = {
    getCaptcha
};
