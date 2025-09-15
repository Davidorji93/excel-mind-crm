Backend (NestJS-style) with Prisma.

After bringing up postgres, run (from backend folder):

npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev

You can seed test users: POST /auth/seed
