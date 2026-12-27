const express = require('express');
const reject = require('./middleware/methodNotAllowed');
const app = express();

app.use(require('./middleware/requestId'));
app.use(require('./middleware/logger'));
app.use(express.json());

app.route('/')
    .head(reject('GET'))
    .get(require('./controllers/info.controller'))
    .all(reject('GET'));
app.use('/api/products', require('./routes/products.routes'));

app.use(require('./middleware/notFound'));
app.use(require('./middleware/errorHandler'));

module.exports = app;
