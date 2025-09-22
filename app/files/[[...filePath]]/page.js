export default async function FilePath({ params }) {
  const { filePath } = await params;
  console.log(await params);
  return (
    <>
      <h1>FilePath /{filePath?.join("/")}</h1>
    </>
  );
}
