export default async function Comments({ params }) {
  console.log(await params);
  const paramsObj = await params;
  const { blogID } = paramsObj;
  return (
    <>
      <div>All Comments on {blogID} Page</div>
    </>
  );
}
