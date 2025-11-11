import { ClipLoader } from "react-spinners";

function Loading() {
  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      height: "100vh" 
    }}>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_j6zKHu8BEYzvw9sK3O5kVj2jE5xA0NNdYw&s" 
        alt="Loading Logo" 
        height={200} 
        style={{ marginBottom: "10px" }} 
      />
      <ClipLoader color="#3CBC28" size={60} />
    </div>
  );
}

export default Loading;
