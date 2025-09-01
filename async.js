  //async and promise
  
const asyntask = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("task is done");
    }, 2000);
  });
};

asyntask()
  .then((task) => {
    console.log(task);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
