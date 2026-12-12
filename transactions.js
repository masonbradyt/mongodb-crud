const session = db.getMongo().startSession();
session.startTransaction();
try {
  const users = session.getDatabase("app").users;
  const accounts = session.getDatabase("app").accounts;
  users.updateOne({ _id: 1 }, { $inc: { balance: -100 } });
  accounts.updateOne({ _id: 2 }, { $inc: { balance: 100 } });
  session.commitTransaction();
} catch (e) {
  session.abortTransaction();
}
