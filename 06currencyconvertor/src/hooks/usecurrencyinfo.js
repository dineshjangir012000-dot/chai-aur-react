import { useState, useEffect } from "react";

export function useCurrencyInfo (currency) {
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
        .then((res) => res.json())
        .then((res) => setData(res[currency]))
        .catch((err) => {
            console.error("Error fetching currency:", err)
            setData({});
        })
        console.log("Data", data);
        
    }, [currency])
    
    // console.log(data);
    return data ;
}