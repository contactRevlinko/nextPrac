// export async function GET() {
//   const secret = process.env.API_SECRET_KEY;

//   console.log("Secret:", secret);

//   return Response.json({
//     message: "Secret read successfully!",
//   }
// );
// }

export async function GET() {
  return Response.json({
    secret: process.env.API_SECRET_KEY,
    publicSecret: process.env.NEXT_PUBLIC_API_SECRET_KEY,
    nodeEnv: process.env.NODE_ENV,
  });
}