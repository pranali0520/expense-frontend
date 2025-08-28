import axios from "axios";
import { toast } from "react-toastify";

const URL = "http://localhost:5000/api";
const apiRequest = async (
  endpoint,
  method = "get",
  body = {},
  extraHeaders = {}
) => {
  const config = {
    method: method,
    url: `${URL}${endpoint}`,
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,
    },
    data: body,
  };

  try {
    const res = await axios(config);
    return res;
  } catch (error) {
    // console.log(error), "error message";
    toast.error(error?.response?.data?.message);

    return error?.response?.data;
  }
};

export default apiRequest;
