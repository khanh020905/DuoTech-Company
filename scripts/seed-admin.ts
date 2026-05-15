import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(__dirname, '../.env') });

async function seedAdmin() {
  const { default: dbConnect } = await import('../src/lib/mongodb');
  const { default: User } = await import('../src/models/User');
  const bcrypt = await import('bcryptjs');

  await dbConnect();

  const hashedPassword = await bcrypt.hash('duotech', 10);

  await User.deleteOne({ username: 'admin' });
  const admin = await User.create({
    username: 'admin',
    email: 'admin@ezgroup.vn',
    passwordHash: hashedPassword,
    role: 'super_admin',
    name: 'DuoTech Admin',
  });

  console.log('Admin user seeded:', admin.username);
  console.log('Password hash preview:', hashedPassword.substring(0, 20) + '...');
  process.exit(0);
}

seedAdmin().catch(err => {
  console.error(err);
  process.exit(1);
});
