import express from 'express';
import 'dotenv/config';
import methodOverride from 'method-override';
import path from 'path';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes';
import permissionRoutes from './routers/permissionRoutes';
import { AuthRequest } from './middleware/rbacMiddleware';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../src/views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static('public'));

// Simulasi session login - ganti id untuk demo RBAC
// id:1 = admin, id:2 = editor, id:3 = viewer
app.use((req: AuthRequest, _res, next) => {
  req.user = { id: 1, role_id: 1 };
  next();
});

app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

app.get('/', (_req, res) => res.redirect('/users'));

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});