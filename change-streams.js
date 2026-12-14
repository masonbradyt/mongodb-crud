const changeStream = db.orders.watch();
changeStream.on("change", (change) => {
  console.log(change.operationType, change.fullDocument);
});
