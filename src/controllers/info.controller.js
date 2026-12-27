const info = {
    fullName: 'Nurlybek Anuar',
    group: 'SE-2534',
    variant: 4,
    resource: 'products',
    endpoints: [
        'GET /',
        'GET /api/products?category=electronics',
        'GET /api/products/:id',
        'POST /api/products',
        'PUT /api/products/:id',
        'PATCH /api/products/:id',
        'DELETE /api/products/:id',
    ],
};

module.exports = (req, res) => res.json(info);
