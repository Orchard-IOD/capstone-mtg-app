import { useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";

// creat Collection form component
export default function CreateCollectionForm({ onCreated }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("Standard");

  const submit = async () => {
    try {
      const res = await API.post("/collections", { name, type });
      toast.success("Collection created");
      setName("");
      onCreated();
    } catch (err) {
      toast.error(err.response?.data?.message || "Create failed");
    }
  };
// TODO change to form 
  return (
    <div> 
      <h3>Create Collection</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Collection name"
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="Standard">Standard</option>
        <option value="Commander">Commander</option>
      </select>
      <button onClick={submit}>Create</button>
    </div>
  );
}
