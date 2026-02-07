import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {

    async function fetchApi() {

      try {
        const API_KEY = import.meta.env.VITE_API_KEY;
        const response = await fetch(
          `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${currency}`
        );
        const result = await response.json();

        setData(result.conversion_rates);
      } catch (error) {
        console.error(error);
      }
    }

    fetchApi();
  }, [currency]);  

  return data;
}

export default useCurrencyInfo;
