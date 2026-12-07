db.users.updateOne(
  { email: "alice@example.com" },
  { $set: { name: "Alice Smith" } }
);
db.users.updateMany({}, { $set: { active: true } });
