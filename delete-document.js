db.users.deleteOne({ email: "alice@example.com" });
db.users.deleteMany({ active: false });
