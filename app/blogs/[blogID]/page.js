export default async function BlogID({ params }) {
  console.log(await params);
  const { blogID } = await params;
  return (
    <>
      <div>Blog {blogID}</div>
    </>
  );
}
