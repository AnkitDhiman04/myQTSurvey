import { ClipLoader } from "react-spinners";

export default function Loading() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}>
      <ClipLoader size={250} color="#293072" />
    </div>
  );
}
