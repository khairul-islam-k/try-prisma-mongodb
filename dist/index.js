import { prisma } from './lib/prisma.js';
async function main() {
    // Create a new user with a post
    const user = await prisma.user.create({
        data: {
            name: 'Alice',
            email: 'khadim@Khadim.com',
        }
    });
    console.log('Created user:', user);
    // Fetch all users with their posts
    // const users = await prisma.user.findMany();
    // console.log("all user", users);
    // single Data
    // const user = await prisma.user.findUnique({
    //   where: {id: "698c7ed5eeb329120ff82c45"}
    // })
    // console.log(user)
    // find by any field, not unique
    // const user = await prisma.user.findMany({
    //   where: { name: 'Alice' }
    // })
    // console.log(user);
    // update one
    // const updateUser = await prisma.user.update({
    //   where: {id: '698c7ed5eeb329120ff82c45'},
    //   data: {name: "MD: Khairul Islam"}
    // })
    // console.log(updateUser);
    // Delete operation
    // const deleteUser = await prisma.user.delete({
    //   where: {id: '698c6c0bc8263a0f6d8ed205'}
    // })
    // console.log(deleteUser);
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
