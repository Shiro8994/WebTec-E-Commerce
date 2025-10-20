fetch("./ProductData.json")
    .then((response) => {

        if (!response.ok)
            throw new Error(`INVALID JSON ${response.status}`);

        return response.json();
    })
    .then((data) => {

    })
    .catch((err) => { 
        console.error("Fetch Error:",err.message) 
    })