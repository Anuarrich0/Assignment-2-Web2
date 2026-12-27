const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const file = path.join(__dirname, '../../data/products.json');
let pending = Promise.resolve();

async function list(category) {
    const products = JSON.parse(await fs.readFile(file, 'utf8'));
    if (category === undefined) return products;
    const value = Array.isArray(category) ? category[0] : category;
    return products.filter(product => product.category.toLowerCase() === value.toLowerCase());
}

async function find(id) {
    return (await list()).find(product => product.id === id);
}

async function change(edit) {
    const previous = pending;
    let release;
    pending = new Promise(resolve => { release = resolve; });
    try {
        await previous;
        const products = await list();
        const result = edit(products);
        if (result) {
            await fs.writeFile(file + '.tmp', JSON.stringify(products, null, 2) + '\n');
            await fs.rename(file + '.tmp', file);
        }
        return result;
    } finally {
        release();
    }
}

async function create(data) {
    return change(products => {
        const now = new Date().toISOString();
        const product = { ...data, id: randomUUID(), createdAt: now, updatedAt: now };
        products.push(product);
        return product;
    });
}

async function update(id, data, partial) {
    return change(products => {
        const index = products.findIndex(product => product.id === id);
        if (index === -1) return;
        const current = products[index];
        products[index] = {
            ...(partial ? current : {}),
            ...data,
            id,
            createdAt: current.createdAt,
            updatedAt: new Date().toISOString(),
        };
        return products[index];
    });
}

async function remove(id) {
    return change(products => {
        const index = products.findIndex(product => product.id === id);
        if (index !== -1) return products.splice(index, 1)[0];
    });
}
const fieldRules = {
    name: {
        required: true,
        valid: (value) => typeof value === 'string' && value.trim().length > 0,
        message: 'name must be a non-empty string',
    },
    category: {
        required: true,
        valid: (value) => typeof value === 'string' && value.trim().length > 0,
        message: 'category must be a non-empty string',
    },
    price: {
        required: true,
        valid: (value) => Number.isFinite(value) && value >= 0,
        message: 'price must be a number greater than or equal to 0',
    },
    inStock: {
        required: false,
        valid: (value) => typeof value === 'boolean',
        message: 'inStock must be a boolean',
    },
};

function validateProduct(body, partial) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { details: ['Body must be a JSON object'] };
    }
    const data = {};
    const details = [];

    for (const [field, rule] of Object.entries(fieldRules)) {
        if (!Object.hasOwn(body, field)) {
            if (!partial && rule.required) {
                details.push(`${field} is required`);
            }
            continue;
        }

        if (!rule.valid(body[field])) {
            details.push(rule.message);
            continue;
        }

        data[field] = body[field];
    }

    return { data, details };
}

module.exports = { list, find, create, update, remove, validateProduct };
