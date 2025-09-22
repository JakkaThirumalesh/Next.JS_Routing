import Link from "next/link";

export default async function Blogs({ params }) {
  console.log(await params);
  return (
    <>
      <h1>All Blogs</h1>
      <h4>Blog 1</h4>
      <h4>Blog 2</h4>
      <h4>Blog 3</h4>
    </>
  );
}
