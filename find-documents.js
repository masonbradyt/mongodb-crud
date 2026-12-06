db.users.find({ age: { $gte: 18 } }).forEach(printjson);
db.users.find({ name: /^A/ });
