import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';
import { PostsService } from '../posts/posts.service';
import { Role } from '../common/decorators/roles.decorator';

async function seed() {
  console.log('🌱 Starting database seeding...');

  const app = await NestFactory.createApplicationContext(AppModule);

  const usersService = app.get(UsersService);
  const postsService = app.get(PostsService);

  try {
    // Create admin user
    const admin = await usersService.create({
      username: 'admin',
      password: 'admin123',
      role: Role.ADMIN,
    });
    console.log('✅ Admin user created:', admin.username);

    // Create regular user
    const user = await usersService.create({
      username: 'john_doe',
      password: 'password123',
      role: Role.USER,
    });
    console.log('✅ Regular user created:', user.username); // Create sample posts
    const post1 = await postsService.create(
      {
        title: 'Welcome to Our Blog!',
        content:
          'This is our first blog post. We are excited to share our thoughts and experiences with you. Stay tuned for more interesting content!',
      },
      user,
    );
    console.log('✅ Post created:', post1.title);

    const post2 = await postsService.create(
      {
        title: 'Getting Started with NestJS',
        content:
          'NestJS is a progressive Node.js framework for building efficient and scalable server-side applications. It uses TypeScript by default and combines elements of OOP, FP, and FRP.',
      },
      user,
    );
    console.log('✅ Post created:', post2.title);

    const post3 = await postsService.create(
      {
        title: 'Database Design Best Practices',
        content:
          'When designing a database, it is important to consider normalization, indexing, and performance. This post covers the essential principles for creating efficient database schemas.',
      },
      admin,
    );
    console.log('✅ Post created:', post3.title);

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Seeded data:');
    console.log('👤 Users:');
    console.log('  - admin (password: admin123) - Admin role');
    console.log('  - john_doe (password: password123) - User role');
    console.log('📝 Posts: 3 sample blog posts');
  } catch (error) {
    console.error('❌ Error during seeding:', error.message);
    if (error.message.includes('duplicate key')) {
      console.log(
        '💡 Tip: It looks like the database is already seeded. Try dropping the tables or using a fresh database.',
      );
    }
  } finally {
    await app.close();
  }
}

// Run the seed function
seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
