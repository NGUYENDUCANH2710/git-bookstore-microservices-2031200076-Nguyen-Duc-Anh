import express from 'express';
import morgan from 'morgan';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
app.use(morgan(process.env.LOG_LEVEL === 'debug' ? 'dev' : 'tiny'));

// Proxy API routes
const apiRoutes = {
  '/users': 'http://user-service:8001',
  '/products': 'http://product-service:8002',
  '/orders': 'http://order-service:8003',
};

for (const [route, target] of Object.entries(apiRoutes)) {
  // TODO: Use the `createProxyMiddleware` to forward requests.
  // The configuration should include the `target` and `changeOrigin: true`.
  // Apply this middleware to the `app` for each route.
  app.use(route, createProxyMiddleware({
    target,
    changeOrigin: true
  }));
}

const PORT = 8000;
app.listen(PORT, () => console.log(`API Gateway running on ${PORT}`));
app.use('/users', createProxyMiddleware({
  target: 'http://user-service:8001',
  changeOrigin: true
}));

app.use('/products', createProxyMiddleware({
  target: 'http://product-service:8002',
  changeOrigin: true
}));

app.use('/orders', createProxyMiddleware({
  target: 'http://order-service:8003',
  changeOrigin: true
}));
