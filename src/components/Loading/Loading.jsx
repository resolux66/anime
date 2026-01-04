import "./Loading.css";

function Loading() {
  return (
    <div className="full-screen d-flex justify-content-center align-items-center">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}
export default Loading;
