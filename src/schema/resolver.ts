import { connectDB } from "@/lib/connect";
import UserModel from "@/model/user.model";

// localstorage schema
// const users = [
//   { id: "1", name: "Alice", age: 30, email: "alice@example.com" },
//   { id: "2", name: "Bob", age: 25, email: "bob@example.com" },
//   { id: "3", name: "Charlie", age: 35, email: "charlie@example.com" },
// ];

const blogs = [
  { id: "1", title: "First Post", content: "This is my first blog post." },
  { id: "2", title: "GraphQL Basics", content: "An introduction to GraphQL." },
];

 export const resolvers = {
  Query: {
    sqi: () => "Hello, GraphQL!",
    users: async() => {
      await connectDB();
      const users = await UserModel.find();
      return users

    },

    user: async (_:any, { id }: {id: string}) => {
      await connectDB();
      const user = UserModel.findById(id);
      return user
    },

    blogs: () => blogs,
    blog: (_:any, { id }: {id: string}) => blogs.find((blog) => blog.id ===id)
  },

  Mutation: {
    createUser: async (_:any, { name, email }: {name:string; email:string }) => {
        // console.log(name,email)
        //  localstorage create
        // const newUser = { id: String(users.length + 1), name,email };
        // console.log(newUser, 'Tis new user');
        // users.push(newUser);
        // return newUser
        //Database create
        await connectDB();
        const newUser = await UserModel.create({ name, email });
        return newUser

    },

    updateUser: async(_:any, {id, name, email}: { id: string; name: string; email: string }) => {
        // const userIndex = users.findIndex((user) => user.id ===id);
        // if (userIndex === -1) {
        //     throw new Error("user not found");
        // };

        // const updateUser = { id, name, email };
        // users[userIndex] = updateUser;
        // return updateUser;
        await connectDB();
        const updateUser = await UserModel.findByIdAndUpdate(
          id,
          { name, email },
          {new: true}
        );
        return updateUser;
    },

    deleteUser: async (_:any, { id }: { id: string }) =>{
      //   const userIndex = users.findIndex((user) => user.id === id);
      //   if (userIndex === -1) {
      //         throw new Error("user not found");
      //   };
      //   const deleteUser = users.splice(userIndex, 1)[0];
      //     return deleteUser;

      // }
      await connectDB();
      const deleteUser = await UserModel.findByIdAndDelete(id);
      return deleteUser;
    },
  }
};