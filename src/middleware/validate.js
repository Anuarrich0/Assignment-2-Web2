module.exports = function validate(rules) {
    return (req, res, next) => {
        const { data, details } = rules(req.body, req.method === 'PATCH');
        if (details.length) {
            return res.status(400).json({ error: { status: 400, message: 'Validation failed', details } });
        }
        req.body = data;
        next();
    };
};
