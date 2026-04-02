const svgCaptcha = require('svg-captcha');

const generateCaptcha = () => {
    const captcha = svgCaptcha.create({
        size: 5,
        ignoreChars: '0o1il',
        noise: 2,
        color: true,
        background: '#f4f4f4',
        width: 150,
        height: 50,
    });

    return captcha;
};

module.exports = generateCaptcha;
