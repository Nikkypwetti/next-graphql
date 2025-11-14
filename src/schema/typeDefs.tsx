import gql from "graphql-tag";

export const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    age: Int!
    email: String!
  }
    type BlogPost {
    id: ID!
    title: String!
    content: String!
  }
    type Mutation {
    createUser  (name: String!, email: String!): User 
    updateUser(id: ID!, name: String!, email: String!): User
    deleteUser(id: ID!): User

  }

  type Query {
    sqi: String
    users: [User!]!
    user (id: ID!): User
    blogs: [BlogPost!]!
    blog(id: ID!):BlogPost
  }
`;