const { PrismaClient } = require('@prisma/client');
const authors = require('./data/authors.json')
const books = require('./data/books.json')

const prisma = new PrismaClient();

async function main() {
    await prisma.books.deleteMany();
    await prisma.authors.deleteMany();

    await prisma.books.creeateMany({
        data: books
    })

    await prisma.authors.creeateMany({
        data: authors
    })

    console.log('Seed ejecutado correctamente');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    });