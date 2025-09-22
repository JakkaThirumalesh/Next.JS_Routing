export default async function Comment({ params }) {
  console.log(await params);
  const paramsObj = await params;
  const { commentID, blogID } = paramsObj;
  return (
    <>
      <div>
        Comment No. <i>{commentID}</i> on {blogID} Page
      </div>
    </>
  );
}
