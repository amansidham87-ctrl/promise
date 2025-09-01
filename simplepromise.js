const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Promise was fulfilled!");
  } else {
    reject(" Promise was rejected.");
  }
});

myPromise
  .then((result) => {
    console.log(result); 
  })
  .catch((error) => {
    console.log(error); 
  });
