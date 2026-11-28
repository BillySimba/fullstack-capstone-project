const { expect } = require('chai');
const giftRoutes = require('../routes/giftRoutes');
const searchRoutes = require('../routes/searchRoutes');
const authRoutes = require('../routes/authRoutes');

describe('GiftLink Backend API Routes', function () {
    it('registers GET /, GET /:id, and POST / on giftRoutes', function () {
        expect(giftRoutes).to.be.a('function');
        const routes = giftRoutes.stack
            .filter((layer) => layer.route)
            .map((layer) => ({
                path: layer.route.path,
                methods: Object.keys(layer.route.methods),
            }));
        expect(routes).to.deep.include({ path: '/', methods: ['get'] });
        expect(routes).to.deep.include({ path: '/:id', methods: ['get'] });
        expect(routes).to.deep.include({ path: '/', methods: ['post'] });
    });

    it('registers GET / on searchRoutes', function () {
        expect(searchRoutes).to.be.a('function');
        const routes = searchRoutes.stack
            .filter((layer) => layer.route)
            .map((layer) => ({
                path: layer.route.path,
                methods: Object.keys(layer.route.methods),
            }));
        expect(routes).to.deep.include({ path: '/', methods: ['get'] });
    });

    it('registers POST /register, POST /login, and PUT /update on authRoutes', function () {
        expect(authRoutes).to.be.a('function');
        const routes = authRoutes.stack
            .filter((layer) => layer.route)
            .map((layer) => ({
                path: layer.route.path,
                methods: Object.keys(layer.route.methods),
            }));
        expect(routes).to.deep.include({ path: '/register', methods: ['post'] });
        expect(routes).to.deep.include({ path: '/login', methods: ['post'] });
        expect(routes).to.deep.include({ path: '/update', methods: ['put'] });
    });
});
