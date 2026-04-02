const validateCaptcha = (req, res, next) => {
    const { captchaInput } = req.body;

    if (!captchaInput) {
        return res.status(400).json({ message: 'CAPTCHA is required' });
    }

    if (!req.session || !req.session.captchaText) {
        return res.status(400).json({ message: 'CAPTCHA session missing or expired' });
    }

    // Case-insensitive comparison
    if (captchaInput.toLowerCase() !== req.session.captchaText.toLowerCase()) {
        return res.status(400).json({ message: 'Invalid CAPTCHA' });
    }

    // CAPTCHA is valid, remove it from session to prevent reuse
    delete req.session.captchaText;

    next();
};

module.exports = validateCaptcha;
