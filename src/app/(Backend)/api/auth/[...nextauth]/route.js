import DBConnection from "@/librabry/mongodb";
import UserModel from "@/models/user";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import CredentialProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialProvider({
      name: "credentials",
      async authorize(credentials) {
        console.log("credentials", credentials);
        try {
          await DBConnection();
          let user = await UserModel.findOne({ email: credentials.email });
          console.log("user_nextauth", user);

          if (!user) {
            return null;
          }
          const isValidPassword = await bcrypt.compare(
            credentials.password,
            user.password
          );
          console.log("isValidPassword", isValidPassword);
          if (!isValidPassword) {
            return null;
          }
          return {
            id: user._id,
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role,
          };
        } catch (error) {
          console.log(error);
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      console.log("user_jwt", user);
      console.log("token_jwt", token);

      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.password = user.password;
        if (account?.provider === "github" || account?.provider === "google") {
          // Default role for social login (Google, Github)
          token.role = "user";
        } else {
          //For CredentialProvider
          token.role = user.role;
        }
      }
      // console.log("account_jwt", account);
      //       account_jwt {
      //    access_token: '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',token_type: 'bearer', scope: 'read:user,user:email',
      //   provider: 'github', type: 'oauth', providerAccountId: '135227330' }

      return token;
    },
    async session({ session, token }) {
      (session.user.id = token.id),
        (session.user.name = token.name),
        (session.user.email = token.email),
        (session.user.password = token.password),
        (session.user.role = token.role);
      console.log("session_session", session);
      //login with credentials
      //       session_session {
      //   user: { name: 'harish', email: 'harish@gmail.com',image: undefined, id: '682e16c7d9b5f659811b0ef7',
      //     password: '$2b$10$XWB0nOOuBbr.50KqkglPAu6ApuzX2sz/MizDnFwWOyDb0ZAScDZ1i', role: 'user'
      //   },
      //   expires: '2025-06-20T18:46:46.861Z'
      // }

      //login with Google, Github
      //       session_session {
      //   user: {
      //     name: 'Sathish CH', email: 'ch.sathish369@gmail.com',
      //     image: 'https://lh3.googleusercontent.com/a/ACg8ocJWLESZ0Th0dNL6YC2L-KNXgEs3WOBKBPkp8IFCzgDYWA18_w=s96-c',
      //     id: '61d11f50-27c9-40df-a837-4ab4d4118f4d', password: undefined, role: 'user'
      //   },
      //   expires: '2025-06-20T19:27:06.419Z'
      // }

      return session;
    },
  },
  // secret: process.env.SECRET_KEY,
  pages: {
    signIn: "/login",
  },
});
