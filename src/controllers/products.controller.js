const products = require('../models/products.model');

function missing(res) {
    return res.status(404).json({ error: { status: 404, message: 'Product not found' } });
}

exports.list = async (req, res) => {
    const data = await products.list(req.query.category);
    res.json({ count: data.length, data });
};

exports.get = async (req, res) => {
    const data = await products.find(req.params.id);
    if (!data) return missing(res);
    res.json({ data });
};

exports.create = async (req, res) => {
    const data = await products.create(req.body);
    res.set('Location', `${req.baseUrl}/${data.id}`).status(201).json({ data });
};

exports.update = async (req, res) => {
    const data = await products.update(req.params.id, req.body, req.method === 'PATCH');
    if (!data) return missing(res);
    res.json({ data });
};

exports.remove = async (req, res) => {
    const deleted = await products.remove(req.params.id);
    if (!deleted) return missing(res);
    res.status(204).end();
};
