import { useState } from "react";
import axios from "axios";

const usePost = (url) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const executePost = async (credentials) => {
    setLoading(true);

    try {
      const res = await axios.post(url, credentials,{withCredentials:true});
      setData(res.data);
      return res.data; 
    } catch (err) {
      setError(err.response?.data || "Something went wrong");
      throw err;
      alert("No User Found")
    } finally {
      setLoading(false);
    }
  };

 
  return { executePost, data, loading, error };
};

export default usePost;